import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import { build } from 'vite'
import { readFileSync } from 'node:fs'

// Build in memory with a synthetic public widget key. No environment files or live endpoints.
const output = await build({
  envFile: false,
  define: {
    'import.meta.env.VITE_TURNSTILE_SITE_KEY': JSON.stringify('offline-fixture'),
    'import.meta.env.VITE_CONVEX_URL': JSON.stringify('https://offline.invalid'),
  },
  build: { write: false },
  logLevel: 'error',
})
const files = new Map(
  [output].flat().flatMap((o) => o.output.map((f) => ['/' + f.fileName, f.code ?? f.source])),
)
const browser = await chromium.launch({
  channel: 'msedge',
  args: ['--disable-background-networking', '--host-resolver-rules=MAP * ~NOTFOUND'],
})
try {
  const page = await browser.newPage({ offline: true, serviceWorkers: 'block' })
  page.setDefaultTimeout(8000)
  await page.routeWebSocket('**/*', () => {})
  const submissions = []
  const csp = JSON.parse(readFileSync('vercel.json', 'utf8'))
    .headers.flatMap((h) => h.headers)
    .find((h) => h.key === 'Content-Security-Policy').value
  await page.route('**/*', (route) => {
    const req = route.request(),
      url = new URL(req.url())
    if (url.href === 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit')
      return route.fulfill({
        contentType: 'application/javascript',
        body: `window.turnstile={
   render(el,options){window.fixture=options;el.textContent="Offline widget";return 'fixture'},
   remove(){window.fixture=null}
 }`,
      })
    if (url.origin !== 'http://localhost:4173') return route.abort()
    if (url.pathname === '/api/demo-partial') {
      assert.ok(!('turnstileToken' in req.postDataJSON()))
      return route.fulfill({ json: { success: true, id: 'fixture' } })
    }
    if (url.pathname === '/api/demo-request') {
      submissions.push(req.postDataJSON())
      return route.fulfill(
        submissions.length % 2
          ? { status: 403, json: { error: 'Verification failed' } }
          : { json: { success: true, id: 'fixture' } },
      )
    }
    if (req.isNavigationRequest())
      return route.fulfill({
        contentType: 'text/html',
        body: files.get('/index.html'),
        headers: { 'Content-Security-Policy': csp },
      })
    const file = files.get(url.pathname)
    return file
      ? route.fulfill({
          body: file,
          contentType: url.pathname.endsWith('.css') ? 'text/css' : 'application/javascript',
        })
      : route.abort()
  })
  for (const source of ['Compare Plan', 'Customize Plan', 'Enterprise Plan']) {
    const enterprise = source === 'Enterprise Plan'
    await page.goto('http://localhost:4173/' + (enterprise ? 'enterprise' : 'pricing'))
    if (!enterprise) {
      await page.locator('[data-testid="plan-card-dash"] button').click()
      if (source === 'Customize Plan') {
        // Return to the same Dash bundle through manual edits.
        await page.getByTestId('module-toggle-kds').click()
        await page.getByTestId('module-toggle-kds').click()
      }
      await page.getByTestId('pricing-enquiry-cta').click()
    }
    const button = page.locator('form button[type=submit]')
    await page.getByText('Offline widget').waitFor()
    assert.ok(await button.isDisabled())
    const partial = enterprise ? null : page.waitForRequest('**/api/demo-partial')
    await page.getByPlaceholder(enterprise ? 'Your name' : 'Your full name').fill('Example')
    await page
      .getByPlaceholder(enterprise ? 'Company or group name' : 'Outlet / brand name')
      .fill('Example')
    await page
      .getByPlaceholder(enterprise ? 'you@company.com' : 'you@business.com')
      .fill('test@example.invalid')
    if (enterprise) {
      await page.getByPlaceholder('+91 98765 43210').fill('9876543210')
      await page.locator('form select').first().selectOption('Multi-Outlet Restaurant Chain')
    } else {
      await page.locator('form input[type=tel]').fill('9999999999')
      await page.getByText(/Select your business type/).click()
      await page.locator('form').getByText('Restaurant', { exact: true }).click()
    }
    if (partial) assert.equal((await partial).postDataJSON().source, source)
    assert.equal(await page.evaluate(() => window.fixture.action), 'demo')
    await page.evaluate(() => window.fixture.callback('expired'))
    await page.locator('form button[type=submit]:enabled').waitFor()
    await page.evaluate(() => window.fixture['expired-callback']())
    await page.getByText('Try again', { exact: true }).waitFor()
    assert.ok(await button.isDisabled())
    await page.getByText('Try again', { exact: true }).click()
    await page.waitForFunction(
      () => window.fixture && !document.body.innerText.includes('Try again'),
    )
    await page.evaluate(() => {
      window.oldWidget = window.fixture
      window.fixture.callback('first')
    })
    await button.click()
    await page.waitForFunction(
      () =>
        window.fixture &&
        window.fixture !== window.oldWidget &&
        document.querySelector('form button[type=submit]:disabled'),
    )
    assert.equal(submissions.at(-1).turnstileToken, 'first')
    await page.evaluate(() => window.fixture.callback('retry'))
    await button.click()
    await button.waitFor({ state: 'detached' })
    assert.equal(submissions.at(-1).turnstileToken, 'retry')
    assert.equal(submissions.at(-1).source, source)
    if (!enterprise) assert.deepEqual(submissions.at(-1).selectedModules, ['pos'])
    console.log(
      'Passed offline widget, CSP, expiration, failure and retry:',
      source,
    )
  }
} finally {
  await browser.close()
}

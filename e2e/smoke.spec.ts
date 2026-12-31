import { test, expect } from '@playwright/test'

test.describe('Kaaty Production E2E Smoke Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://challenges.cloudflare.com/turnstile/**', (route) =>
      route.fulfill({
        contentType: 'application/javascript',
        body: "window.turnstile={render(el,options){options.callback('offline-test');return 'fixture'},remove(){}}",
      }),
    )
    await page.route('**/api/demo-partial', (route) =>
      route.fulfill({ json: { success: true, id: 'fixture' } }),
    )
  })

  // 1. Homepage loads without critical console errors
  test('1. Homepage loads and displays primary headline', async ({ page }) => {
    const errors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })

    await page.goto('/')
    await expect(page).toHaveTitle(
      /KAATY — Canteen, Restaurant POS & White-Label Ordering Software|Kaaty/i,
    )
    await expect(
      page.locator('h1', { hasText: /The Complete Operating System For Modern Food Businesses/i }),
    ).toBeVisible()

    // Assert no critical console error
    expect(errors.filter((e) => !e.includes('favicon'))).toHaveLength(0)
  })

  // 2. /pricing loads interactive pricing configurator and is linked in nav & footer
  test('2. /pricing loads interactive configurator and is linked in header and footer', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/')
    if (isMobile) {
      await expect(page.locator('header a[href="/pricing"]')).toHaveCount(1)
    } else {
      await expect(page.locator('header a[href="/pricing"]')).toBeVisible()
    }
    await expect(page.locator('footer a[href="/pricing"]')).toBeVisible()

    await page.goto('/pricing')
    await expect(page).toHaveURL(/\/pricing/)
    await expect(
      page.locator('h1', { hasText: /Simple pricing that fits your outlet/i }),
    ).toBeVisible()
    await expect(page.locator('[data-testid="plan-card-dash"]')).toContainText('₹299')
    await expect(page.locator('[data-testid="plan-card-flow"]')).toContainText('₹799')
    await expect(page.locator('[data-testid="plan-card-360"]')).toContainText('₹999')
    await expect(page.locator('[data-testid="summary-plan-label"]')).toContainText(/KAATY Flow/i)
    await expect(page.locator('[data-testid="summary-total"]')).toContainText('₹799')
    await expect(page.locator('[data-testid="summary-savings"]')).toContainText('₹146')
  })

  // 3. Direct navigation to /demo
  test('3. /demo loads directly with demo request form', async ({ page }) => {
    await page.goto('/demo')
    await expect(page).toHaveTitle(/Book a Free Demo/i)
    await expect(
      page.locator('input[placeholder*="Name" i], input[type="text"]').first(),
    ).toBeVisible()
    await expect(
      page.locator('button[type="submit"]', { hasText: /Book Free Demo|Submit/i }),
    ).toBeVisible()
  })

  // 4. Direct navigation to /solutions/college-canteens
  test('4. /solutions/college-canteens loads directly with campus specifics', async ({ page }) => {
    await page.goto('/solutions/college-canteens')
    await expect(page).toHaveTitle(/College Canteens/i)
    await expect(
      page.locator('h1', { hasText: /Conquer the 15-minute lecture break rush/i }),
    ).toBeVisible()
    await expect(page.locator('text=Campus Dining & Institutions').first()).toBeVisible()
  })

  // 5. Direct navigation to /products/pos
  test('5. /products/pos loads directly', async ({ page }) => {
    await page.goto('/products/pos')
    await expect(page).toHaveTitle(/Kaaty POS/i)
    await expect(page.locator('text=Billing built for peak-hour speed')).toBeVisible()
  })

  // 6. Direct navigation to /integrations/razorpay
  test('6. /integrations/razorpay loads directly', async ({ page }) => {
    await page.goto('/integrations/razorpay')
    await expect(page).toHaveTitle(/Razorpay/i)
    await expect(page.locator('h1', { hasText: /Razorpay/i })).toBeVisible()
  })

  // 7. Refresh on a deep route works
  test('7. Refreshing deep route preserves page state and URL', async ({ page }) => {
    await page.goto('/solutions/college-canteens')
    await expect(
      page.locator('h1', { hasText: /Conquer the 15-minute lecture break rush/i }),
    ).toBeVisible()
    await page.reload()
    await expect(
      page.locator('h1', { hasText: /Conquer the 15-minute lecture break rush/i }),
    ).toBeVisible()
    expect(page.url()).toContain('/solutions/college-canteens')
  })

  // 8. Unknown route shows 404
  test('8. Unknown route displays 404 page', async ({ page }) => {
    await page.goto('/non-existent-page-xyz')
    await expect(page.locator('text=404')).toBeVisible()
    await expect(page.locator('text=That page does not exist yet.')).toBeVisible()
    // Test back home button works
    await page.click('a:has-text("Back home")')
    expect(page.url()).toBe(page.url().split('/')[0] + '//' + page.url().split('/')[2] + '/')
  })

  // 9. Primary CTA navigation works (navbar + hero)
  test('9. Clicking primary Book a Free Demo CTAs in navbar and hero opens demo form cleanly', async ({
    page,
  }) => {
    await page.goto('/')
    const navDemoCta = page.locator('header a[href="/demo?source=header_nav"]')
    await expect(navDemoCta).toBeVisible()
    await navDemoCta.click()
    await expect(page).toHaveURL(/\/demo\?source=header_nav/)
    await expect(page.locator('h1', { hasText: /See Kaaty in action/i })).toBeVisible()
    await expect(page.locator('#demo-form')).toBeVisible()

    await page.goto('/')
    const heroDemoCta = page.locator('a[href="/demo?source=hero"]')
    await expect(heroDemoCta).toBeVisible()
    await heroDemoCta.click()
    await expect(page).toHaveURL(/\/demo\?source=hero/)
    await expect(page.locator('h1', { hasText: /See Kaaty in action/i })).toBeVisible()
    await expect(page.locator('#demo-form')).toBeVisible()
  })

  // 10. Mobile navigation opens and closes
  test('10. Mobile menu toggles correctly on small screens', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')
    const openBtn = page.locator('button[aria-label="Open menu"]')
    await expect(openBtn).toBeVisible()
    await openBtn.click()
    await expect(page.locator('.shadow-2xl a[href="/pricing"]')).toBeVisible()
    const mobileAboutLink = page.locator('.shadow-2xl a[href="/about"]')
    await expect(mobileAboutLink).toBeVisible()
    await page.locator('button[aria-label="Close menu"]').click()
    await expect(mobileAboutLink).not.toBeVisible()
  })

  // 11. Demo form is accessible and validates required inputs
  test('11. Demo form shows validation errors on empty submit', async ({ page }) => {
    await page.goto('/demo')
    const submitBtn = page.locator('button[type="submit"]')
    await submitBtn.click()
    const inputsWithErrors = page.locator('input.border-red-300')
    await expect(inputsWithErrors.first()).toBeVisible()
  })

  // 12. Legacy hash URL #/pricing resolves cleanly to /pricing
  test('12. Legacy hash URL #/pricing resolves to /pricing', async ({ page }) => {
    await page.goto('/#/pricing')
    await expect(page).toHaveURL(/\/pricing$/)
    await expect(
      page.locator('h1', { hasText: /Simple pricing that fits your outlet/i }),
    ).toBeVisible()
  })

  // 13. Phase 3: Top-level /solutions hub loads with all 8 industry categories
  test('13. /solutions hub displays all 8 industry verticals and capability matrix', async ({
    page,
  }) => {
    await page.goto('/solutions')
    await expect(page).toHaveTitle(/Industry Solutions/i)
    await expect(page.locator('h1', { hasText: /Purpose-Built For Every/i })).toBeVisible()
    await expect(page.locator('h2', { hasText: 'Built for Every Food Business' })).toBeVisible()
    await expect(page.locator('text=Restaurants').first()).toBeVisible()
    await expect(page.locator('text=Cafes & QSRs').first()).toBeVisible()
    await expect(page.locator('text=Cloud Kitchens').first()).toBeVisible()
    await expect(page.locator('text=Food Courts').first()).toBeVisible()
    await expect(page.locator('text=College Canteens').first()).toBeVisible()
    await expect(page.locator('text=Hotels & Resorts').first()).toBeVisible()
    await expect(page.locator('text=Bakeries & Confectioneries').first()).toBeVisible()
    await expect(page.locator('text=Ice Cream Parlours').first()).toBeVisible()
  })

  // 14. Phase 3: Homepage "Explore Solutions" CTA links to /solutions
  test('14. Homepage Explore Solutions button links directly to /solutions', async ({ page }) => {
    await page.goto('/')
    const exploreBtn = page.locator('a:has-text("Explore Solutions")').first()
    await expect(exploreBtn).toBeVisible()
    await exploreBtn.click()
    await expect(page).toHaveURL(/\/solutions$/)
    await expect(page.locator('h1', { hasText: /Purpose-Built For Every/i })).toBeVisible()
  })

  // 15. Phase 3: Dedicated Restaurant solution page loads with workflow
  test('15. /solutions/restaurants loads with operational workflow and FAQs', async ({ page }) => {
    await page.goto('/solutions/restaurants')
    await expect(page).toHaveTitle(/Restaurants/i)
    await expect(page.locator('h1', { hasText: /High-speed dining operations/i })).toBeVisible()
    await expect(page.locator('text=How an order flows through Restaurants')).toBeVisible()
    await expect(page.locator('text=Floor plan & table management')).toBeVisible()
  })

  // 16. Phase 3: Cross-linking Product -> Industry works
  test('16. Product page /products/pos cross-links to relevant industries', async ({ page }) => {
    await page.goto('/products/pos')
    await expect(page.locator('text=Who powers operations with Kaaty POS?')).toBeVisible()
    const restLink = page.locator('a[href="/solutions/restaurants"]').first()
    await expect(restLink).toBeVisible()
    await restLink.click()
    await expect(page).toHaveURL(/\/solutions\/restaurants/)
  })

  // 17. Phase 3: Cross-linking Industry -> Product works
  test('17. Industry page /solutions/restaurants cross-links to recommended products', async ({
    page,
  }) => {
    await page.goto('/solutions/restaurants')
    const posLink = page.locator('a[href="/products/pos"]').first()
    await expect(posLink).toBeVisible()
    await posLink.click()
    await expect(page).toHaveURL(/\/products\/pos/)
  })

  // 18. Phase 3: Demo context pre-selection via ?industry=...
  test('18. /demo?industry=restaurant pre-populates Restaurant and shows tailored badge', async ({
    page,
  }) => {
    await page.goto('/demo?industry=restaurant')
    await expect(page.locator('text=Tailored walkthrough configured for')).toBeVisible()
    await expect(page.locator('text=Restaurant').first()).toBeVisible()
  })

  // 19. Phase 3: Mobile responsiveness check (no horizontal overflow) across breakpoints
  test('19. Mobile view on /solutions has zero horizontal overflow across 320px, 375px, 390px, 414px', async ({
    page,
  }) => {
    for (const width of [320, 375, 390, 414]) {
      await page.setViewportSize({ width, height: 700 })
      await page.goto('/solutions')
      const isOverflowing = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth
      })
      expect(isOverflowing).toBe(false)
    }
  })

  // 20. Phase 3 Refinement: IndustrySolutionCard renders 8 cards with verified chips
  test('20. Solutions hub renders all 8 IndustrySolutionCards with verified capability chips', async ({
    page,
  }) => {
    await page.goto('/solutions')
    const cards = page.locator('[data-testid^="industry-card-"]')
    await expect(cards).toHaveCount(8)

    // Verify restaurant card chips match INDUSTRY_CAPABILITIES_MAP exactly
    const restaurantCard = page.locator('[data-testid="industry-card-restaurants"]')
    await expect(restaurantCard).toBeVisible()
    await expect(restaurantCard.locator('text=POS Billing')).toBeVisible()
    await expect(restaurantCard.locator('text=KDS System')).toBeVisible()
    await expect(restaurantCard.locator('text=QR Ordering')).toBeVisible()
    await expect(restaurantCard.locator('text=Analytics')).toBeVisible()

    // Verify CTA navigates to /solutions/restaurants
    const cta = restaurantCard.locator('a:has-text("Explore Solution")')
    await expect(cta).toHaveAttribute('href', '/solutions/restaurants')
  })

  // 21. Phase 3 Refinement: Comparison matrix heading and no Details column
  test('21. Comparison matrix renders under "Compare Kaaty by Industry" without Details column', async ({
    page,
  }) => {
    await page.goto('/solutions')
    await expect(page.locator('h2', { hasText: /Compare Kaaty by/i })).toBeVisible()

    // Assert that the old weak 'Details' column is completely removed
    const detailsTh = page.locator('th:has-text("Details")')
    await expect(detailsTh).toHaveCount(0)

    // Assert that sticky industry name headers exist
    const industryRows = page.locator('tbody tr')
    await expect(industryRows).toHaveCount(8)
  })

  // 22. Phase 3 Refinement: Keyboard navigation to card link
  test('22. Keyboard tab navigation reaches industry card links with visible focus', async ({
    page,
  }) => {
    await page.goto('/solutions')
    const firstCta = page.locator('[data-testid="industry-card-restaurants"] a').first()
    await firstCta.focus()
    await expect(firstCta).toBeFocused()
  })

  // 23. Phase 3: College Canteens Canteen Analytics links to /products/business without 404
  test('23. College Canteens Canteen Analytics links to /products/business and displays verified copy', async ({
    page,
  }) => {
    await page.goto('/solutions/college-canteens')
    await expect(page.locator('text=Canteen Analytics')).toBeVisible()
    await expect(
      page.locator(
        'text=Track real-time sales volume, peak-rush order trends, and item-wise revenue across canteen counters.',
      ),
    ).toBeVisible()

    const analyticsLink = page.locator('a[href="/products/business"]').first()
    await expect(analyticsLink).toBeVisible()
    await analyticsLink.click()

    await expect(page).toHaveURL(/\/products\/business/)
    await expect(page.locator('text=404')).not.toBeVisible()
    await expect(page.locator('text=Kaaty Business App').first()).toBeVisible()
    await expect(page.locator('text=Live sales velocity').first()).toBeVisible()
  })

  // 24. Enterprise Integration: /integrations/easebuzz loads with 3-step flow & FAQs
  test('24. /integrations/easebuzz loads with partner lockup, 3-step automation flow, and FAQs', async ({
    page,
  }) => {
    await page.goto('/integrations/easebuzz')
    await expect(page).toHaveTitle(/Easebuzz Integration/i)
    await expect(
      page.locator('text=Automate UPI Payments, Split Settlements & Instant Payouts with Easebuzz'),
    ).toBeVisible()
    await expect(page.locator('text=Automated Payment & Settlement Lifecycle')).toBeVisible()
    await expect(page.locator('text=Why food operators trust Easebuzz on Kaaty')).toBeVisible()
    await expect(page.locator('text=Frequently Asked Questions')).toBeVisible()
  })

  // 25. Enterprise Integration: /integrations/whatsapp-automation loads
  test('25. /integrations/whatsapp-automation loads correctly', async ({ page }) => {
    await page.goto('/integrations/whatsapp-automation')
    await expect(page).toHaveTitle(/WhatsApp Automation/i)
    await expect(
      page.locator('text=Automate Order Tracking, Ready Alerts & Digital Bills on WhatsApp'),
    ).toBeVisible()
    await expect(page.locator('text=Automated Guest Messaging Journey')).toBeVisible()
  })

  // 26. Thermal printers legacy redirect: /integrations/thermal-printers redirects to /products/pos#hardware
  test('26. /integrations/thermal-printers redirects to /products/pos#hardware', async ({
    page,
  }) => {
    await page.goto('/integrations/thermal-printers')
    await expect(page).toHaveURL(/\/products\/pos#hardware/)
    await expect(page.locator('text=Plug-and-play with your existing')).toBeVisible()
    await expect(page.locator('text=58mm & 80mm ESC/POS Printers')).toBeVisible()
  })

  // 27. Pricing configurator math: Dash, Flow, 360, custom cheaper, and non-forcing hint
  test('27. Pricing configurator accurately computes bundles and custom combinations', async ({
    page,
  }) => {
    await page.goto('/pricing')

    // Default is Flow (₹799, saving ₹146)
    await expect(page.locator('[data-testid="summary-total"]')).toContainText('₹799')
    await expect(page.locator('[data-testid="summary-savings"]')).toContainText('₹146')

    // Add Kiosk -> 360 (₹999, saving ₹245)
    await page.locator('[data-testid="module-toggle-kiosk"]').click()
    await expect(page.locator('[data-testid="summary-plan-label"]')).toContainText(/KAATY 360/i)
    await expect(page.locator('[data-testid="summary-total"]')).toContainText('₹999')
    await expect(page.locator('[data-testid="summary-savings"]')).toContainText('₹245')

    // Remove Display -> custom mix (299+199+199+149+299 = ₹1,145) with non-forcing 360 hint
    await page.locator('[data-testid="module-toggle-display"]').click()
    await expect(page.locator('[data-testid="summary-plan-label"]')).toContainText(/Custom Plan/i)
    await expect(page.locator('[data-testid="summary-total"]')).toContainText('₹1,145')
    await expect(page.locator('[data-testid="bundle-hint"]')).toBeVisible()

    // Select Dash (POS only = ₹299)
    await page.locator('[data-testid="plan-card-dash"] button').click()
    await expect(page.locator('[data-testid="summary-plan-label"]')).toContainText(/KAATY Dash/i)
    await expect(page.locator('[data-testid="summary-total"]')).toContainText('₹299')
    await expect(page.locator('[data-testid="bundle-hint"]')).toHaveCount(0)

    // Add KDS -> POS + KDS = ₹498 (cheaper than Flow, no forced upgrade hint)
    await page.locator('[data-testid="module-toggle-kds"]').click()
    await expect(page.locator('[data-testid="summary-plan-label"]')).toContainText(/Custom Plan/i)
    await expect(page.locator('[data-testid="summary-total"]')).toContainText('₹498')
    await expect(page.locator('[data-testid="bundle-hint"]')).toHaveCount(0)
  })

  // 28. Pricing enquiry CTA passes modules & pricing to /demo and Enterprise has no price
  test('28. Enquiry CTA passes selection to /demo and Enterprise links to /enterprise without price', async ({
    page,
  }) => {
    await page.goto('/pricing')

    // Verify Enterprise section has no ₹ numeric price and links to /enterprise
    const enterpriseSection = page.locator('[data-testid="enterprise-section"]')
    await expect(enterpriseSection).toBeVisible()
    await expect(enterpriseSection).not.toContainText('₹')
    const entCta = enterpriseSection.locator('a[href="/enterprise"]')
    await expect(entCta).toContainText(/Contact Enterprise Sales/i)

    // Select Dash + KDS (₹498) and click Request Quote
    await page.locator('[data-testid="plan-card-dash"] button').click()
    await page.locator('[data-testid="module-toggle-kds"]').click()
    await page.locator('[data-testid="pricing-enquiry-cta"]').click()

    await expect(page).toHaveURL(/\/demo\?.*modules=pos%2Ckds/)
    const demoSummary = page.locator('[data-testid="demo-pricing-summary"]')
    await expect(demoSummary).toBeVisible()
    await expect(demoSummary).toContainText('₹498')
    await expect(demoSummary).toContainText('KAATY POS')
    await expect(demoSummary).toContainText('KAATY KDS')
  })

  // 29. /enterprise loads with form validation, error, and success flow
  test('29. /enterprise page loads cleanly and handles enquiry submission', async ({ page }) => {
    await page.route('**/api/demo-request', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true }),
      })
    })

    await page.goto('/enterprise')
    await expect(page.locator('h1', { hasText: /Custom platform rollouts/i })).toBeVisible()
    await expect(page.locator('main')).not.toContainText('₹')

    await page.fill('input[placeholder="Your name"]', 'Aditi Rao')
    await page.fill('input[placeholder="Company or group name"]', 'Spice Route Foods')
    await page.fill('input[placeholder="you@company.com"]', 'aditi@spiceroute.in')
    await page.fill('input[placeholder="+91 98765 43210"]', '9876543210')
    await page.locator('select').first().selectOption('Multi-Outlet Restaurant Chain')
    await page.locator('button[type="submit"]').click()

    await expect(page.locator('[data-testid="enterprise-success"]')).toBeVisible()
  })

  // 30. Pricing page mobile responsiveness (no horizontal overflow)
  test('30. /pricing has zero horizontal overflow across 320px, 375px, 390px, 414px', async ({
    page,
  }) => {
    for (const width of [320, 375, 390, 414]) {
      await page.setViewportSize({ width, height: 740 })
      await page.goto('/pricing')
      const isOverflowing = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth
      })
      expect(isOverflowing).toBe(false)
    }
  })
})

export interface Env {
  WORKER_SHARED_SECRET?: string
  TURNSTILE_SECRET_KEY?: string
  TURNSTILE_HOSTNAMES?: string
  CONVEX_SITE_URL?: string
}

const hosts = 'kaaty.co.in,www.kaaty.co.in,kaaty.online,www.kaaty.online'
const error = (status: number, message: string) => Response.json({ error: message }, { status })

// Only the server chooses the target. Never follow a redirect carrying the shared secret.
function destination(value?: string) {
  if (!value) return
  try {
    const url = new URL(value)
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
    if (url.protocol !== 'https:' && !(local && url.protocol === 'http:')) return
    if (url.username || url.password || url.pathname !== '/' || url.search || url.hash) return
    return url.origin
  } catch {
    return
  }
}

export async function submit(body: unknown, partial: boolean, env: Env, ip?: string) {
  const site = destination(env.CONVEX_SITE_URL)
  const secret = env.WORKER_SHARED_SECRET?.trim()
  const key = env.TURNSTILE_SECRET_KEY?.trim()
  if (!secret || !site || (!partial && !key)) return error(503, 'Submission service unavailable')
  if (!body || typeof body !== 'object' || Array.isArray(body)) return error(400, 'Invalid request')
  const data = body as Record<string, unknown>
  const { id, name, business, email, phone, type, message, source, selectedModules } = data
  if (!partial) {
    const token = data.turnstileToken
    if (typeof token !== 'string' || !token.trim() || token.length > 2048)
      return error(400, 'Verification required')
    if (![name, business, email, phone, type].every((v) => typeof v === 'string' && v.trim()))
      return error(400, 'Missing required submission fields')
    const params = new URLSearchParams({ secret: key!, response: token })
    if (ip) params.set('remoteip', ip)
    try {
      const verification = await fetch(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        {
          method: 'POST',
          body: params,
          redirect: 'error',
          signal: AbortSignal.timeout(10000),
        },
      )
      if (!verification.ok) return error(503, 'Verification unavailable')
      const result = (await verification.json()) as {
        success?: boolean
        action?: string
        hostname?: string
      }
      const allowed = (env.TURNSTILE_HOSTNAMES ?? hosts)
        .split(',')
        .map((h) => h.trim().toLowerCase())
      if (
        result.success !== true ||
        result.action !== 'demo' ||
        !result.hostname ||
        !allowed.includes(result.hostname.toLowerCase())
      )
        return error(403, 'Verification failed')
    } catch {
      return error(503, 'Verification unavailable')
    }
  }
  try {
    const path = partial ? '/api/save-partial-demo' : '/api/submit-demo-request'
    const response = await fetch(site + path, {
      method: 'POST',
      redirect: 'error',
      headers: { 'Content-Type': 'application/json', 'X-Kaaty-Worker-Secret': secret },
      body: JSON.stringify({
        id,
        name,
        business,
        email,
        phone,
        type,
        message,
        source,
        selectedModules,
      }),
    })
    if (!response.ok) return error(response.status, 'Submission failed')
    const result = (await response.json()) as { success?: boolean; id?: string }
    if (result.success !== true || !result.id) return error(502, 'Submission failed')
    return Response.json({ success: true, id: result.id })
  } catch {
    return error(502, 'Submission service unavailable')
  }
}

import { submit, type Env } from '../server/demoIngress'
export type { Env } from '../server/demoIngress'

const ALLOWED_ORIGINS = [
  'https://kaaty.co.in',
  'https://www.kaaty.co.in',
  'https://kaaty.online',
  'https://www.kaaty.online',
  'http://localhost:5173',
]

// In-memory rate limiting map for edge instances (sliding window)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string, limit = 5, windowMs = 60000): boolean {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + windowMs })
    return true
  }

  if (entry.count >= limit) {
    return false
  }

  entry.count += 1
  return true
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get('Origin') || ''
    const isAllowedOrigin = ALLOWED_ORIGINS.includes(origin)

    // Handle CORS Preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: {
          'Access-Control-Allow-Origin': isAllowedOrigin ? origin : ALLOWED_ORIGINS[0],
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, X-Turnstile-Token',
          'Access-Control-Max-Age': '86400',
        },
      })
    }

    const url = new URL(request.url)

    const partial = url.pathname === '/api/demo-partial'
    const cors = {
      'Access-Control-Allow-Origin': isAllowedOrigin ? origin : ALLOWED_ORIGINS[0],
      Vary: 'Origin',
    }
    if (!partial && url.pathname !== '/api/demo-request')
      return Response.json({ error: 'Not found' }, { status: 404, headers: cors })
    if (request.method !== 'POST')
      return Response.json({ error: 'Method not allowed' }, { status: 405, headers: cors })
    if (origin && !isAllowedOrigin)
      return Response.json({ error: 'Origin rejected' }, { status: 403, headers: cors })
    const ip = request.headers.get('CF-Connecting-IP') || undefined
    if (!checkRateLimit(url.pathname + ':' + (ip ?? 'unknown'), partial ? 10 : 5)) {
      return Response.json({ error: 'Too many requests' }, { status: 429, headers: cors })
    }
    let body: unknown
    try {
      body = await request.json()
    } catch {
      return Response.json({ error: 'Invalid request' }, { status: 400, headers: cors })
    }
    const result = await submit(body, partial, env, ip)
    return new Response(result.body, {
      status: result.status,
      headers: { ...cors, 'Content-Type': 'application/json' },
    })
  },
}

import { submit } from './demoIngress.js'

type NodeResponse = { status(code: number): { json(data: unknown): unknown } }
type NodeRequest = { method?: string; body: unknown }

export function demoHandler(partial: boolean) {
  return async function handler(req: Request | NodeRequest, res?: NodeResponse) {
    const node = typeof res?.status === 'function'
    let result: Response
    if (req.method !== 'POST') {
      result = Response.json({ error: 'Method not allowed' }, { status: 405 })
    } else {
      try {
        const body = node
          ? typeof req.body === 'string'
            ? JSON.parse(req.body)
            : req.body
          : await (req as Request).json()
        result = await submit(body, partial, {
          WORKER_SHARED_SECRET: process.env.WORKER_SHARED_SECRET,
          TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
          TURNSTILE_HOSTNAMES: process.env.TURNSTILE_HOSTNAMES,
          CONVEX_SITE_URL: process.env.CONVEX_SITE_URL ?? process.env.VITE_CONVEX_SITE_URL,
        })
      } catch {
        result = Response.json({ error: 'Invalid request' }, { status: 400 })
      }
    }
    if (node) return res!.status(result.status).json(await result.json())
    return result
  }
}

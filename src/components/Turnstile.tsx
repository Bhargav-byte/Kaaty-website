import { useEffect, useRef, useState } from 'react'

type Widget = {
  render(container: HTMLElement, options: Record<string, unknown>): string
  remove(id: string): void
}
const sitekey = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim()
let pending: Promise<Widget> | undefined

function loadWidget() {
  if (!pending) {
    pending = new Promise<Widget>((resolve, reject) => {
      const script = document.createElement('script')
      const fail = () => {
        clearTimeout(timer)
        script.remove()
        pending = undefined
        reject(new Error('Verification unavailable'))
      }
      const timer = window.setTimeout(fail, 15000)
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.onerror = fail
      script.onload = () => {
        clearTimeout(timer)
        const widget = (window as Window & { turnstile?: Widget }).turnstile
        if (widget) resolve(widget)
        else fail()
      }
      document.head.appendChild(script)
    })
  }
  return pending
}

export function Turnstile({ onToken }: { onToken: (value: string) => void }) {
  const container = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, retry] = useState(0)
  useEffect(() => {
    if (!sitekey) return
    let active = true
    let remove: (() => void) | undefined
    const fail = () => {
      if (active) {
        onToken('')
        setFailed(true)
      }
    }
    loadWidget()
      .then((widget) => {
        if (!active || !container.current) return
        const id = widget.render(container.current, {
          sitekey,
          action: 'demo',
          size: 'flexible',
          retry: 'never',
          callback: (token: string) => {
            if (active) {
              setFailed(false)
              onToken(token)
            }
          },
          'expired-callback': fail,
          'error-callback': fail,
          'timeout-callback': fail,
        })
        remove = () => widget.remove(id)
      })
      .catch(fail)
    return () => {
      active = false
      remove?.()
    }
  }, [attempt, onToken])
  if (!sitekey) return <p role="alert">Verification is unavailable. Please try again later.</p>
  return (
    <div>
      <div ref={container} />
      {failed && (
        <p role="alert">
          Verification failed.{' '}
          <button
            type="button"
            className="underline"
            onClick={() => {
              setFailed(false)
              retry((n) => n + 1)
            }}
          >
            Try again
          </button>
        </p>
      )}
    </div>
  )
}

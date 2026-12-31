import { Turnstile } from './Turnstile'
import React from 'react'
import { Container, Eyebrow } from './Primitives'
import { Icon } from './Icon'
import { trackEvent } from '../lib/analytics'
import { ENTERPRISE_CAPABILITIES } from '../data/pricing'

type EnterpriseFormState = {
  name: string
  business: string
  phone: string
  email: string
  outlets: string
  type: string
  message: string
}

const OUTLET_RANGES = ['2–5 outlets', '6–15 outlets', '16–50 outlets', '50+ outlets'] as const
const ENTERPRISE_TYPES = [
  'Multi-Outlet Restaurant Chain',
  'Food Court / Multi-Vendor',
  'Hotel / Hospitality Group',
  'University / Institutional Campus',
  'Corporate Cafeteria',
  'Cloud Kitchen Group',
  'Other',
] as const

export function EnterprisePage() {
  const [form, setForm] = React.useState<EnterpriseFormState>({
    name: '',
    business: '',
    phone: '',
    email: '',
    outlets: '',
    type: '',
    message: '',
  })
  const [errors, setErrors] = React.useState<Partial<Record<keyof EnterpriseFormState, string>>>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [turnstileToken, setToken] = React.useState('')
  const [verificationAttempt, retryVerification] = React.useState(0)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [submitted, setSubmitted] = React.useState(false)
  const startedRef = React.useRef(false)

  React.useEffect(() => {
    trackEvent('page_view', { path: '/enterprise' })
  }, [])

  const updateField =
    (key: keyof EnterpriseFormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      if (!startedRef.current) {
        startedRef.current = true
        trackEvent('demo_form_start', { source: 'enterprise_page' })
      }
      setForm((prev) => ({ ...prev, [key]: e.target.value }))
      if (errors[key]) {
        setErrors((prev) => ({ ...prev, [key]: undefined }))
      }
    }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const nextErrors: Partial<Record<keyof EnterpriseFormState, string>> = {}

    if (!form.name.trim()) nextErrors.name = 'Please enter your name'
    if (!form.business.trim()) nextErrors.business = 'Please enter your organization name'
    const phoneDigits = form.phone.replace(/\D/g, '')
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      nextErrors.phone = 'Enter a valid phone number'
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid work email address'
    }
    if (!form.type) nextErrors.type = 'Please select your business category'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      trackEvent('demo_form_error', { error_fields: Object.keys(nextErrors) })
      return
    }

    if (submitting || !turnstileToken) return
    setSubmitting(true)
    setSubmitError(null)

    const composedMessage = [
      '[Enterprise Sales Enquiry]',
      form.outlets ? `Estimated Outlets: ${form.outlets}` : null,
      form.message.trim() || null,
    ]
      .filter(Boolean)
      .join('\n')

    try {
      const ingressEndpoint = import.meta.env.VITE_DEMO_INGRESS_URL || '/api/demo-request'
      const response = await fetch(ingressEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          business: form.business.trim(),
          phone: form.phone.trim(),
          email: form.email.trim(),
          type: form.type,
          turnstileToken,
          message: composedMessage,
          source: 'Enterprise Plan',
        }),
      })

      if (!response.ok) {
        const errData = await response.json().catch(() => null)
        throw new Error(errData?.error || 'Could not submit your enquiry right now.')
      }

      trackEvent('demo_form_submit', { business_type: form.type, source: 'enterprise_page' })
      setSubmitted(true)
    } catch (err) {
      setToken('')
      retryVerification((n) => n + 1)
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your request. Please check your connection and try again.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-white">
      {/* ── Dark Navy Hero ───────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-navy-950 pt-[128px] pb-16 text-white sm:pt-[144px] sm:pb-20">
        <div className="pointer-events-none absolute inset-0 dotgrid opacity-25" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-kaaty-500/50 to-transparent" />

        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow className="mx-auto bg-white/10 text-kaaty-300 ring-white/15">
              KAATY Enterprise
            </Eyebrow>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.5vw,3.45rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-white">
              Custom platform rollouts for{' '}
              <span className="gradient-text">growing food groups</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-[clamp(1rem,1.35vw,1.15rem)] leading-relaxed text-navy-300">
              Designed for multi-outlet brands, food courts, hospitality groups, and institutional
              campuses. Pricing is scoped privately around your deployment, integrations, and agreed
              support policy.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#enterprise-enquiry"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .getElementById('enterprise-enquiry')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-kaaty-500 px-6 font-display text-[15px] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(255,107,0,.7)] transition-all hover:bg-kaaty-600"
              >
                Talk to Enterprise Sales
                <Icon name="arrow-right" size={16} />
              </a>
              <a
                href="/pricing"
                className="inline-flex h-12 items-center gap-2 rounded-xl bg-white/10 px-6 font-display text-[15px] font-semibold text-white ring-1 ring-inset ring-white/20 transition-colors hover:bg-white/15"
              >
                <Icon name="arrow-left" size={15} />
                Back to Pricing
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Capabilities Grid ────────────────────────────────────────────── */}
      <section className="border-b border-navy-100 bg-navy-50/40 py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.65rem,3vw,2.3rem)] font-extrabold tracking-[-.025em] text-navy">
                What Enterprise engagements cover
              </h2>
              <p className="mt-2.5 text-[15px] leading-relaxed text-navy-500">
                Every capability below is configured and confirmed during scoping based on your
                operational requirements and commercial agreement.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ENTERPRISE_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-2xl border border-navy-200 bg-white p-5 transition-all hover:border-kaaty-300 hover:shadow-soft"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-kaaty-50 text-kaaty-600">
                    <Icon name={cap.icon} size={18} />
                  </span>
                  <h3 className="mt-3.5 font-display text-[14.5px] font-bold leading-snug text-navy">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-navy-500">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── Enterprise Sales Form ────────────────────────────────────────── */}
      <section id="enterprise-enquiry" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div>
              <Eyebrow>Contact Enterprise Sales</Eyebrow>
              <h2 className="mt-4 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-extrabold leading-[1.12] tracking-[-.025em] text-navy">
                Share your rollout requirements
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-navy-500">
                Tell us about your outlets, brands, and operational goals. Our team will follow up
                to scope a tailored proposal—including commercial terms, onboarding plan, and
                support policy.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  {
                    icon: 'layers',
                    title: 'Tailored commercial scope',
                    desc: 'No fixed public rate card—quotes align to outlet count, modules, and integrations.',
                  },
                  {
                    icon: 'settings-2',
                    title: 'Guided onboarding',
                    desc: 'Structured menu migration, hardware compatibility check, and staff training.',
                  },
                  {
                    icon: 'headphones',
                    title: 'Agreed support policy',
                    desc: 'Priority support availability and escalation channels defined in your agreement.',
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy-950 text-kaaty-400">
                      <Icon name={item.icon} size={17} />
                    </span>
                    <div>
                      <div className="font-display text-[14.5px] font-bold text-navy">
                        {item.title}
                      </div>
                      <p className="text-[13.5px] text-navy-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-navy-200 bg-white p-6 shadow-soft sm:p-8">
              {submitted ? (
                <div
                  data-testid="enterprise-success"
                  className="flex flex-col items-start gap-4 rounded-xl border border-emerald-200 bg-emerald-50 p-6"
                  role="status"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-600 text-white">
                    <Icon name="check" size={22} strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-display text-[18px] font-bold text-navy">
                      Enquiry received, {form.name.split(' ')[0]}
                    </h3>
                    <p className="mt-1 text-[14px] leading-relaxed text-navy-600">
                      Thank you for contacting KAATY Enterprise Sales. Our team will reach out to{' '}
                      <strong>{form.email}</strong> to schedule a scoping conversation.
                    </p>
                  </div>
                  <a
                    href="/pricing"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-kaaty-600 hover:text-kaaty-700"
                  >
                    <Icon name="arrow-left" size={14} />
                    Return to Pricing
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-semibold text-navy-700">
                        Full Name <span className="text-kaaty-500">*</span>
                      </span>
                      <input
                        type="text"
                        value={form.name}
                        onChange={updateField('name')}
                        placeholder="Your name"
                        className={`h-11 w-full rounded-xl border bg-navy-50/50 px-3.5 text-[14px] text-navy outline-none transition-all placeholder:text-navy-300 focus:border-kaaty-400 focus:bg-white focus:ring-4 focus:ring-kaaty-500/10 ${
                          errors.name ? 'border-red-300 ring-2 ring-red-100' : 'border-navy-200'
                        }`}
                      />
                      {errors.name && (
                        <span className="mt-1 block text-[12px] text-red-600">{errors.name}</span>
                      )}
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-semibold text-navy-700">
                        Organization / Brand <span className="text-kaaty-500">*</span>
                      </span>
                      <input
                        type="text"
                        value={form.business}
                        onChange={updateField('business')}
                        placeholder="Company or group name"
                        className={`h-11 w-full rounded-xl border bg-navy-50/50 px-3.5 text-[14px] text-navy outline-none transition-all placeholder:text-navy-300 focus:border-kaaty-400 focus:bg-white focus:ring-4 focus:ring-kaaty-500/10 ${
                          errors.business ? 'border-red-300 ring-2 ring-red-100' : 'border-navy-200'
                        }`}
                      />
                      {errors.business && (
                        <span className="mt-1 block text-[12px] text-red-600">
                          {errors.business}
                        </span>
                      )}
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-semibold text-navy-700">
                        Work Email <span className="text-kaaty-500">*</span>
                      </span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={updateField('email')}
                        placeholder="you@company.com"
                        className={`h-11 w-full rounded-xl border bg-navy-50/50 px-3.5 text-[14px] text-navy outline-none transition-all placeholder:text-navy-300 focus:border-kaaty-400 focus:bg-white focus:ring-4 focus:ring-kaaty-500/10 ${
                          errors.email ? 'border-red-300 ring-2 ring-red-100' : 'border-navy-200'
                        }`}
                      />
                      {errors.email && (
                        <span className="mt-1 block text-[12px] text-red-600">{errors.email}</span>
                      )}
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-semibold text-navy-700">
                        Phone <span className="text-kaaty-500">*</span>
                      </span>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={updateField('phone')}
                        placeholder="+91 98765 43210"
                        className={`h-11 w-full rounded-xl border bg-navy-50/50 px-3.5 text-[14px] text-navy outline-none transition-all placeholder:text-navy-300 focus:border-kaaty-400 focus:bg-white focus:ring-4 focus:ring-kaaty-500/10 ${
                          errors.phone ? 'border-red-300 ring-2 ring-red-100' : 'border-navy-200'
                        }`}
                      />
                      {errors.phone && (
                        <span className="mt-1 block text-[12px] text-red-600">{errors.phone}</span>
                      )}
                    </label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-semibold text-navy-700">
                        Business Category <span className="text-kaaty-500">*</span>
                      </span>
                      <select
                        value={form.type}
                        onChange={updateField('type')}
                        className={`h-11 w-full rounded-xl border bg-navy-50/50 px-3.5 text-[14px] text-navy outline-none transition-all focus:border-kaaty-400 focus:bg-white focus:ring-4 focus:ring-kaaty-500/10 ${
                          errors.type ? 'border-red-300 ring-2 ring-red-100' : 'border-navy-200'
                        }`}
                      >
                        <option value="">Select category…</option>
                        {ENTERPRISE_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      {errors.type && (
                        <span className="mt-1 block text-[12px] text-red-600">{errors.type}</span>
                      )}
                    </label>

                    <label className="block">
                      <span className="mb-1.5 block text-[13px] font-semibold text-navy-700">
                        Estimated Outlet Count
                      </span>
                      <select
                        value={form.outlets}
                        onChange={updateField('outlets')}
                        className="h-11 w-full rounded-xl border border-navy-200 bg-navy-50/50 px-3.5 text-[14px] text-navy outline-none transition-all focus:border-kaaty-400 focus:bg-white focus:ring-4 focus:ring-kaaty-500/10"
                      >
                        <option value="">Select range…</option>
                        {OUTLET_RANGES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-semibold text-navy-700">
                      Requirements &amp; Integrations
                    </span>
                    <textarea
                      value={form.message}
                      onChange={updateField('message')}
                      rows={4}
                      placeholder="Share outlet locations, brand count, custom API/ERP needs, or rollout timeline…"
                      className="w-full rounded-xl border border-navy-200 bg-navy-50/50 px-3.5 py-2.5 text-[14px] text-navy outline-none transition-all placeholder:text-navy-300 focus:border-kaaty-400 focus:bg-white focus:ring-4 focus:ring-kaaty-500/10"
                    />
                  </label>

                  <Turnstile key={verificationAttempt} onToken={setToken} />
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] text-red-700"
                    >
                      <Icon name="alert-triangle" size={16} className="mt-0.5 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting || !turnstileToken}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-navy-950 px-6 font-display text-[15px] font-semibold text-white transition-all hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Icon name="refresh-cw" size={16} className="animate-spin" />
                        Sending request…
                      </>
                    ) : (
                      <>
                        Contact Enterprise Sales
                        <Icon name="arrow-right" size={16} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-[12px] text-navy-400">
                    Protected — we never share your organization details.
                  </p>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

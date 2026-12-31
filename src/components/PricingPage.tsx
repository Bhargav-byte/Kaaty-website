import React from 'react'
import { Container, Button, Eyebrow, SectionHead } from './Primitives'
import { Icon } from './Icon'
import { useRouter } from '../lib/router'
import { trackEvent } from '../lib/analytics'
import {
  BILLING_NOTES,
  ENTERPRISE_CAPABILITIES,
  PRICING_FAQS,
  PRICING_MODULES,
  PRICING_MODULE_MAP,
  PRICING_PLANS,
  calculatePricing,
  formatINR,
  getPlanModules,
  parsePricingEnquiryParams,
  serializePricingEnquiryUrl,
  type ModuleId,
  type SelfServePlanId,
} from '../data/pricing'

function AnimatedPrice({ value, className = '' }: { value: number; className?: string }) {
  const spanRef = React.useRef<HTMLSpanElement | null>(null)
  const prevRef = React.useRef(value)

  React.useEffect(() => {
    const el = spanRef.current
    if (!el) return

    const start = prevRef.current
    const end = value
    if (start === end) {
      el.textContent = formatINR(end)
      return
    }

    prevRef.current = end

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      el.textContent = formatINR(end)
      return
    }

    // Retrigger subtle pop animation via class toggle
    el.classList.remove('price-pop')
    void el.offsetWidth
    el.classList.add('price-pop')

    const duration = 260
    const startTime = performance.now()
    let rafId = 0

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(start + (end - start) * eased)
      if (spanRef.current) {
        spanRef.current.textContent = formatINR(current)
      }
      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [value])

  return (
    <span
      ref={spanRef}
      className={`inline-block tabular-nums ${className}`}
      aria-live="polite"
      aria-atomic="true"
    >
      {formatINR(value)}
    </span>
  )
}

function getInitialPricingState(search: string): {
  modules: ModuleId[]
  invalidNotice: boolean
} {
  try {
    const parsed = parsePricingEnquiryParams(search)
    if (parsed.calculation) {
      return {
        modules: parsed.calculation.selectedModules,
        invalidNotice: parsed.ignoredInvalidParams,
      }
    }
    return {
      modules: getPlanModules('flow'),
      invalidNotice: parsed.ignoredInvalidParams,
    }
  } catch {
    return {
      modules: getPlanModules('flow'),
      invalidNotice: false,
    }
  }
}

export function PricingPage() {
  const { search } = useRouter()
  return <PricingPageContent key={search} search={search} />
}

function PricingPageContent({ search }: { search: string }) {
  const { navigate } = useRouter()
  const initialState = React.useMemo(() => getInitialPricingState(search), [search])

  const [selectedModules, setSelectedModules] = React.useState<ModuleId[]>(initialState.modules)
  // Track the selection path independently of the bundle the modules match.
  const [planSource, setPlanSource] = React.useState('pricing_configurator')
  const [showInvalidNotice, setShowInvalidNotice] = React.useState(initialState.invalidNotice)
  const [isPreparingEnquiry, setIsPreparingEnquiry] = React.useState(false)
  const [openFaq, setOpenFaq] = React.useState<number | null>(0)

  React.useEffect(() => {
    trackEvent('pricing_view', { path: '/pricing' })
  }, [])

  const pricing = React.useMemo(() => calculatePricing(selectedModules), [selectedModules])

  const scrollToConfigurator = () => {
    const el = document.getElementById('configurator')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectPlan = (planId: SelfServePlanId, fromComparison = false) => {
    setPlanSource(fromComparison ? 'pricing_compare' : 'pricing_configurator')
    setSelectedModules(getPlanModules(planId))
    trackEvent('cta_click', {
      cta_text: `Select ${planId}`,
      plan_tier: planId,
    })
    if (fromComparison) {
      scrollToConfigurator()
    }
  }

  const handleToggleModule = (moduleId: ModuleId) => {
    setPlanSource('pricing_configurator')
    setSelectedModules((prev) => {
      const exists = prev.includes(moduleId)
      if (exists) {
        return prev.filter((id) => id !== moduleId)
      }
      return [...prev, moduleId]
    })
  }

  const handleRemoveModule = (moduleId: ModuleId) => {
    setPlanSource('pricing_configurator')
    setSelectedModules((prev) => prev.filter((id) => id !== moduleId))
  }

  const handleClearAll = () => {
    setPlanSource('pricing_configurator')
    setSelectedModules([])
  }

  const handleApplyHint = () => {
    if (!pricing.bundleHint) return
    setPlanSource('pricing_configurator')
    setSelectedModules(getPlanModules(pricing.bundleHint.targetPlanId))
  }

  const enquiryHref = serializePricingEnquiryUrl(pricing.selectedModules, planSource)

  const handleRequestQuote = () => {
    if (pricing.selectedModules.length === 0 || isPreparingEnquiry) return
    setIsPreparingEnquiry(true)
    const targetUrl = enquiryHref
    trackEvent('cta_click', {
      cta_text: 'Request Quote',
      plan_tier: pricing.matchedPlan || 'custom',
      cta_target: targetUrl,
    })
    // Brief visual confirmation before routing to the enquiry form
    window.setTimeout(() => {
      navigate(targetUrl)
      setIsPreparingEnquiry(false)
    }, 120)
  }

  const comparisonRows = [
    ...PRICING_MODULES.map((mod) => ({
      label: mod.name,
      sublabel: `${formatINR(mod.monthlyPrice)}/mo standalone`,
      dash: mod.id === 'pos',
      flow: mod.id !== 'kiosk',
      all360: true,
      enterprise: 'Included as scoped',
    })),
    {
      label: 'Multi-outlet & multi-brand HQ',
      sublabel: 'Centralized oversight & permissions',
      dash: false,
      flow: false,
      all360: false,
      enterprise: 'Custom',
    },
    {
      label: 'Custom APIs & integrations',
      sublabel: 'ERP, campus, or accounting links',
      dash: false,
      flow: false,
      all360: false,
      enterprise: 'Custom',
    },
    {
      label: 'Onboarding & support',
      sublabel: 'Rollout plan & support policy',
      dash: 'Standard',
      flow: 'Standard',
      all360: 'Standard',
      enterprise: 'Dedicated',
    },
  ]

  return (
    <div className="bg-white pb-24 lg:pb-0">
      {/* ── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-navy-100 bg-white pt-[124px] pb-12 sm:pt-[140px] sm:pb-16">
        <div className="pointer-events-none absolute inset-0 grid-bg grid-bg-fade opacity-70" />
        <Container className="relative">
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow className="mx-auto">Plans &amp; Pricing</Eyebrow>
            <h1 className="mt-5 font-display text-[clamp(2.1rem,4.4vw,3.45rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-navy">
              Simple pricing that <span className="gradient-text">fits your outlet</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[clamp(1rem,1.35vw,1.14rem)] leading-relaxed text-navy-500">
              Pick a ready-made plan or build your own module stack. All prices are shown{' '}
              <strong className="font-semibold text-navy-800">per outlet, per month</strong>,
              excluding taxes and hardware.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold">
              <a
                href="#plans"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="rounded-full border border-navy-200 bg-white px-4 py-1.5 text-navy-700 transition-colors hover:border-kaaty-300 hover:text-kaaty-600"
              >
                Compare plans
              </a>
              <a
                href="#configurator"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToConfigurator()
                }}
                className="rounded-full border border-navy-200 bg-white px-4 py-1.5 text-navy-700 transition-colors hover:border-kaaty-300 hover:text-kaaty-600"
              >
                Customize modules
              </a>
              <a
                href="#enterprise"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('enterprise')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="rounded-full border border-navy-200 bg-white px-4 py-1.5 text-navy-700 transition-colors hover:border-navy-400 hover:text-navy"
              >
                Enterprise
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Invalid Query Parameter Notice ───────────────────────────────── */}
      {showInvalidNotice && (
        <div className="border-b border-amber-200 bg-amber-50">
          <Container className="flex items-center justify-between gap-3 py-2.5 text-[13px] text-amber-900">
            <div className="flex items-center gap-2">
              <Icon name="alert-triangle" size={15} className="shrink-0 text-amber-600" />
              <span>
                Some unrecognized module parameters in your link were skipped. Your pricing estimate
                reflects only valid KAATY modules.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowInvalidNotice(false)}
              className="shrink-0 rounded-lg p-1 text-amber-700 transition-colors hover:bg-amber-100"
              aria-label="Dismiss notice"
            >
              <Icon name="x" size={15} />
            </button>
          </Container>
        </div>
      )}

      {/* ── 1. Ready-Made Plans ──────────────────────────────────────────── */}
      <section id="plans" className="bg-white py-14 sm:py-16">
        <Container>
          <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3 md:items-stretch">
            {PRICING_PLANS.map((plan) => {
              const planCalc = calculatePricing(plan.modules)
              const isSelected = pricing.matchedPlan === plan.id
              const isRecommended = Boolean(plan.recommended)

              return (
                <div
                  key={plan.id}
                  data-testid={`plan-card-${plan.id}`}
                  className={`relative flex flex-col rounded-2xl p-6 transition-all duration-200 ${
                    isRecommended
                      ? `bg-navy-950 text-white shadow-lift ${
                          isSelected
                            ? 'ring-2 ring-kaaty-500 ring-offset-2 ring-offset-white'
                            : 'ring-1 ring-white/10 hover:-translate-y-0.5'
                        }`
                      : `bg-white text-navy ${
                          isSelected
                            ? 'border-2 border-kaaty-500 shadow-soft'
                            : 'border border-navy-200 hover:border-navy-300 hover:shadow-soft hover:-translate-y-0.5'
                        }`
                  }`}
                >
                  <div className="mb-3 h-[22px]">
                    {plan.badge ? (
                      <span
                        className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          isRecommended
                            ? 'bg-kaaty-500 text-white'
                            : 'bg-kaaty-50 text-kaaty-700 ring-1 ring-inset ring-kaaty-200'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    ) : (
                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-navy-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-navy-600">
                        Core POS
                      </span>
                    )}
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2
                        className={`font-display text-[21px] font-extrabold tracking-tight ${
                          isRecommended ? 'text-white' : 'text-navy'
                        }`}
                      >
                        {plan.name}
                      </h2>
                      <p
                        className={`mt-1 text-[13.5px] leading-snug ${
                          isRecommended ? 'text-navy-300' : 'text-navy-500'
                        }`}
                      >
                        {plan.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-b pb-5 border-dashed border-current/15">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`font-display text-[34px] font-extrabold leading-none tracking-[-.03em] tabular-nums ${
                          isRecommended ? 'text-white' : 'text-navy'
                        }`}
                      >
                        {formatINR(plan.monthlyPrice)}
                      </span>
                      <span
                        className={`text-[13px] font-medium ${
                          isRecommended ? 'text-navy-300' : 'text-navy-500'
                        }`}
                      >
                        / outlet / mo
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px]">
                      <span className={isRecommended ? 'text-navy-400' : 'text-navy-400'}>
                        Excl. taxes &amp; hardware
                      </span>
                      {planCalc.savings > 0 && (
                        <span
                          className={`rounded-full px-2 py-0.5 font-semibold ${
                            isRecommended
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          Save {formatINR(planCalc.savings)}/mo
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2.5 text-[13.5px]">
                    {plan.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full ${
                            isRecommended
                              ? 'bg-kaaty-500/20 text-kaaty-400'
                              : 'bg-kaaty-50 text-kaaty-600'
                          }`}
                        >
                          <Icon name="check" size={11} strokeWidth={3} />
                        </span>
                        <span className={isRecommended ? 'text-navy-100' : 'text-navy-700'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <p
                    className={`mt-4 text-[12px] ${
                      isRecommended ? 'text-navy-400' : 'text-navy-400'
                    }`}
                  >
                    Best for: {plan.idealFor}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleSelectPlan(plan.id, true)}
                    aria-pressed={isSelected}
                    className={`mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl font-display text-[14px] font-semibold transition-all duration-200 cursor-pointer ${
                      isRecommended
                        ? isSelected
                          ? 'bg-kaaty-500 text-white shadow-[0_8px_22px_-8px_rgba(255,107,0,.7)]'
                          : 'bg-kaaty-500 text-white hover:bg-kaaty-600'
                        : isSelected
                          ? 'bg-navy-950 text-white hover:bg-navy-800'
                          : 'border border-navy-200 bg-white text-navy hover:border-kaaty-400 hover:text-kaaty-600'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Icon name="check" size={16} strokeWidth={2.5} />
                        Selected in builder
                      </>
                    ) : (
                      <>
                        {plan.ctaLabel}
                        <Icon name="arrow-right" size={15} />
                      </>
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── 2. Interactive Pricing Configurator ──────────────────────────── */}
      <section
        id="configurator"
        className="scroll-mt-20 border-y border-navy-100 bg-navy-50/50 py-16 sm:py-20"
      >
        <Container>
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <Eyebrow>Interactive builder</Eyebrow>
                <h2 className="mt-4 font-display text-[clamp(1.65rem,3vw,2.3rem)] font-extrabold leading-[1.12] tracking-[-.025em] text-navy">
                  Customize your module stack
                </h2>
                <p className="mt-2 text-[15px] text-navy-500">
                  Start with Dash, pick Flow or 360, or toggle individual modules to build exactly
                  what your outlet needs. Bundle savings apply automatically.
                </p>
              </div>

              {/* Quick preset pills */}
              <div className="flex flex-wrap items-center gap-2">
                {PRICING_PLANS.map((plan) => {
                  const active = pricing.matchedPlan === plan.id
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => handleSelectPlan(plan.id)}
                      className={`h-9 rounded-lg px-3.5 text-[13px] font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-navy-950 text-white shadow-sm'
                          : 'border border-navy-200 bg-white text-navy-700 hover:border-kaaty-300 hover:text-kaaty-600'
                      }`}
                    >
                      {plan.shortName}
                    </button>
                  )
                })}
                <button
                  type="button"
                  onClick={handleClearAll}
                  disabled={selectedModules.length === 0}
                  className="h-9 rounded-lg px-3 text-[13px] font-medium text-navy-500 transition-colors hover:bg-white hover:text-navy disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            </div>

            <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_380px] xl:gap-8">
              {/* Left: Toggleable Modules Grid */}
              <div className="space-y-4">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {PRICING_MODULES.map((mod) => {
                    const active = selectedModules.includes(mod.id)
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        data-testid={`module-toggle-${mod.id}`}
                        aria-pressed={active}
                        onClick={() => handleToggleModule(mod.id)}
                        className={`group flex h-full flex-col rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kaaty-500 focus-visible:ring-offset-2 ${
                          active
                            ? 'border-kaaty-500 bg-white shadow-[0_8px_24px_-16px_rgba(255,107,0,.45)] ring-1 ring-kaaty-500/20'
                            : 'border-navy-200 bg-white hover:border-navy-300 hover:shadow-sm'
                        }`}
                      >
                        <div className="flex w-full items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <span
                              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-200 ${
                                active
                                  ? 'bg-kaaty-500 text-white'
                                  : 'bg-navy-50 text-navy-600 group-hover:bg-kaaty-50 group-hover:text-kaaty-600'
                              }`}
                            >
                              <Icon name={mod.icon} size={19} />
                            </span>
                            <div>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-display text-[15px] font-bold text-navy">
                                  {mod.name}
                                </span>
                              </div>
                              <div className="mt-0.5 text-[12.5px] font-medium text-navy-500">
                                {mod.tagline}
                              </div>
                            </div>
                          </div>

                          <span
                            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-all duration-200 ${
                              active
                                ? 'border-kaaty-500 bg-kaaty-500 text-white scale-105'
                                : 'border-navy-300 bg-white text-transparent group-hover:border-kaaty-400'
                            }`}
                            aria-hidden="true"
                          >
                            <Icon name="check" size={13} strokeWidth={3} />
                          </span>
                        </div>

                        <p className="mt-3 flex-1 text-[13px] leading-relaxed text-navy-500">
                          {mod.description}
                        </p>

                        <div className="mt-4 flex w-full items-center justify-between border-t border-navy-100 pt-3">
                          <span className="font-display text-[15px] font-bold text-navy tabular-nums">
                            {formatINR(mod.monthlyPrice)}
                            <span className="text-[12px] font-medium text-navy-400">/mo</span>
                          </span>
                          <span
                            className={`text-[11.5px] font-semibold ${
                              active ? 'text-kaaty-600' : 'text-navy-400'
                            }`}
                          >
                            {active ? 'Added' : 'Add module'}
                          </span>
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Non-forcing bundle suggestion — ONLY shown when adding lowers the price */}
                {pricing.bundleHint && (
                  <div
                    data-testid="bundle-hint"
                    className="flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-start gap-2.5 text-[13.5px] text-emerald-950">
                      <Icon name="tag" size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                      <span>
                        <strong>Optional bundle savings:</strong> Adding{' '}
                        {pricing.bundleHint.missingModules
                          .map((id) => PRICING_MODULE_MAP[id].name)
                          .join(', ')}{' '}
                        completes <strong>{pricing.bundleHint.targetPlanName}</strong> and lowers
                        your monthly total from {formatINR(pricing.monthlyTotal)} to{' '}
                        <strong>{formatINR(pricing.bundleHint.targetPrice)}/mo</strong> (save{' '}
                        {formatINR(pricing.bundleHint.lowerBy)}/mo).
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyHint}
                      className="shrink-0 rounded-lg bg-emerald-700 px-3.5 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-emerald-800 cursor-pointer"
                    >
                      Switch to {pricing.bundleHint.targetPlanName}
                    </button>
                  </div>
                )}

                {/* Start with Dash helper row */}
                {pricing.matchedPlan === 'dash' && (
                  <div className="flex flex-wrap items-center gap-2 rounded-xl border border-kaaty-200/80 bg-kaaty-50/60 px-4 py-3 text-[13px] text-navy-700">
                    <span className="font-semibold text-navy">Quick add to Dash:</span>
                    {(['kds', 'qr', 'display', 'serve', 'kiosk'] as ModuleId[]).map((id) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleToggleModule(id)}
                        className="inline-flex items-center gap-1 rounded-full border border-kaaty-200 bg-white px-2.5 py-1 text-[12px] font-semibold text-navy-700 transition-colors hover:border-kaaty-400 hover:text-kaaty-700 cursor-pointer"
                      >
                        <Icon name="plus" size={12} className="text-kaaty-500" />
                        {PRICING_MODULE_MAP[id].shortName} (
                        {formatINR(PRICING_MODULE_MAP[id].monthlyPrice)})
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Live Sticky Summary */}
              <aside
                aria-label="Pricing summary"
                data-testid="pricing-summary"
                className="rounded-2xl border border-navy-200 bg-white p-6 shadow-soft lg:sticky lg:top-[92px]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    data-testid="summary-plan-label"
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-bold uppercase tracking-wider ${
                      pricing.matchedPlan === 'flow'
                        ? 'bg-navy-950 text-white'
                        : pricing.matchedPlan === '360'
                          ? 'bg-kaaty-50 text-kaaty-700 ring-1 ring-inset ring-kaaty-200'
                          : pricing.matchedPlan === 'dash'
                            ? 'bg-navy-100 text-navy-700'
                            : pricing.matchedPlan === 'custom'
                              ? 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200'
                              : 'bg-navy-50 text-navy-500'
                    }`}
                  >
                    {pricing.planLabel}
                  </span>
                  <span className="text-[12px] font-medium text-navy-400">
                    {pricing.selectedModules.length} of 6 modules
                  </span>
                </div>

                {/* Live Animated Price */}
                <div className="mt-5 border-b border-navy-100 pb-5">
                  <div className="flex items-baseline gap-2">
                    <AnimatedPrice
                      value={pricing.monthlyTotal}
                      className="font-display text-[42px] font-extrabold leading-none tracking-[-.035em] text-navy"
                    />
                    <span className="text-[14px] font-medium text-navy-500">/ outlet / mo</span>
                  </div>
                  <p className="mt-2 text-[12.5px] text-navy-500">
                    Per outlet, per month · Excluding taxes &amp; hardware
                  </p>
                  <p className="mt-1.5 text-[12px] text-navy-400">{pricing.pricingRuleNote}</p>
                </div>

                {/* Selected Modules List */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-[12px] font-semibold uppercase tracking-wider text-navy-400">
                    <span>Selected modules</span>
                    {selectedModules.length > 0 && (
                      <button
                        type="button"
                        onClick={handleClearAll}
                        className="normal-case tracking-normal font-medium text-navy-400 hover:text-kaaty-600 cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {pricing.moduleDetails.length === 0 ? (
                    <div className="mt-3 rounded-xl border border-dashed border-navy-200 bg-navy-50/60 p-4 text-center">
                      <p className="text-[13px] font-medium text-navy-600">
                        No modules selected yet.
                      </p>
                      <div className="mt-3 flex flex-wrap justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSelectPlan('dash')}
                          className="rounded-lg border border-navy-200 bg-white px-3 py-1.5 text-[12px] font-semibold text-navy hover:border-kaaty-400 cursor-pointer"
                        >
                          Start with Dash
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectPlan('flow')}
                          className="rounded-lg bg-kaaty-500 px-3 py-1.5 text-[12px] font-semibold text-white hover:bg-kaaty-600 cursor-pointer"
                        >
                          Pick Flow
                        </button>
                      </div>
                    </div>
                  ) : (
                    <ul className="mt-3 divide-y divide-navy-100">
                      {pricing.moduleDetails.map((mod) => (
                        <li
                          key={mod.id}
                          className="flex items-center justify-between gap-2 py-2.5 text-[13.5px]"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <Icon name={mod.icon} size={15} className="shrink-0 text-kaaty-500" />
                            <span className="truncate font-medium text-navy-800">{mod.name}</span>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="tabular-nums font-semibold text-navy-700">
                              {formatINR(mod.monthlyPrice)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveModule(mod.id)}
                              aria-label={`Remove ${mod.name}`}
                              className="grid h-6 w-6 place-items-center rounded-md text-navy-400 transition-colors hover:bg-navy-100 hover:text-navy cursor-pointer"
                            >
                              <Icon name="x" size={13} />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* Bundle Savings Breakdown */}
                {pricing.selectedModules.length > 0 && (
                  <div className="mt-4 space-y-2 border-t border-navy-100 pt-4 text-[13.5px]">
                    <div className="flex items-center justify-between text-navy-500">
                      <span>Individual subtotal</span>
                      <span
                        className={`tabular-nums ${
                          pricing.savings > 0
                            ? 'line-through text-navy-400'
                            : 'font-semibold text-navy-700'
                        }`}
                      >
                        {formatINR(pricing.subtotal)}/mo
                      </span>
                    </div>

                    {pricing.savings > 0 && (
                      <div
                        data-testid="summary-savings"
                        className="flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-800"
                      >
                        <span className="flex items-center gap-1.5">
                          <Icon name="tag" size={14} className="text-emerald-600" />
                          Bundle savings ({pricing.savingsPercent}%)
                        </span>
                        <span className="tabular-nums">−{formatINR(pricing.savings)}/mo</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 font-display text-[15px] font-bold text-navy">
                      <span>Monthly total</span>
                      <span className="tabular-nums" data-testid="summary-total">
                        {formatINR(pricing.monthlyTotal)}/mo
                      </span>
                    </div>
                  </div>
                )}

                {/* Separate Billing Disclosure */}
                <div className="mt-4 rounded-xl bg-navy-50 p-3 text-[12px] leading-relaxed text-navy-500">
                  <span className="font-semibold text-navy-700">Separate charges:</span> Applicable
                  taxes (GST), hardware, and optional onboarding or integration services are billed
                  separately.
                </div>

                {/* Enquiry CTA */}
                <button
                  type="button"
                  data-testid="pricing-enquiry-cta"
                  onClick={handleRequestQuote}
                  disabled={pricing.selectedModules.length === 0 || isPreparingEnquiry}
                  className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-kaaty-500 px-5 font-display text-[14.5px] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(255,107,0,.7)] transition-all duration-200 hover:bg-kaaty-600 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 cursor-pointer"
                >
                  {isPreparingEnquiry ? (
                    <>
                      <Icon name="refresh-cw" size={16} className="animate-spin" />
                      Preparing enquiry…
                    </>
                  ) : (
                    <>
                      Request Quote for This Plan
                      <Icon name="arrow-right" size={16} />
                    </>
                  )}
                </button>
                <p className="mt-2.5 text-center text-[11.5px] text-navy-400">
                  No payment required today. Passes your exact selection to our team.
                </p>
              </aside>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3. Compact Comparison Matrix ─────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <SectionHead
              eyebrow="At a glance"
              title="Compare plans side by side"
              sub="Every plan scales per outlet, per month—upgrade or adjust modules as your operations grow."
            />

            <div
              tabIndex={0}
              role="region"
              aria-label="Plan comparison"
              className="mt-10 overflow-x-auto rounded-2xl border border-navy-200 bg-white shadow-soft"
            >
              <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-navy-200">
                    <th className="w-[34%] px-5 py-4 font-display text-[13px] font-bold uppercase tracking-wider text-navy-500">
                      Module / Capability
                    </th>
                    <th className="px-4 py-4 text-center">
                      <div className="font-display text-[15px] font-extrabold text-navy">Dash</div>
                      <div className="text-[12.5px] font-semibold text-navy-500 tabular-nums">
                        ₹299/mo
                      </div>
                    </th>
                    <th className="bg-navy-950 px-4 py-4 text-center text-white">
                      <div className="inline-flex items-center gap-1.5 rounded-full bg-kaaty-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Recommended
                      </div>
                      <div className="mt-1 font-display text-[15px] font-extrabold">Flow</div>
                      <div className="text-[12.5px] font-semibold text-navy-300 tabular-nums">
                        ₹799/mo
                      </div>
                    </th>
                    <th className="px-4 py-4 text-center">
                      <div className="font-display text-[15px] font-extrabold text-navy">360</div>
                      <div className="text-[12.5px] font-semibold text-navy-500 tabular-nums">
                        ₹999/mo
                      </div>
                    </th>
                    <th className="px-4 py-4 text-center">
                      <div className="font-display text-[15px] font-extrabold text-navy">
                        Enterprise
                      </div>
                      <div className="text-[12.5px] font-semibold text-kaaty-600">Custom</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-navy-100">
                  {comparisonRows.map((row) => (
                    <tr key={row.label} className="transition-colors hover:bg-navy-50/50">
                      <td className="px-5 py-3.5">
                        <div className="font-semibold text-navy-800">{row.label}</div>
                        <div className="text-[12px] text-navy-400">{row.sublabel}</div>
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <ComparisonCell value={row.dash} />
                      </td>
                      <td className="bg-navy-950/[0.03] px-4 py-3.5 text-center">
                        <ComparisonCell value={row.flow} highlight />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <ComparisonCell value={row.all360} />
                      </td>
                      <td className="px-4 py-3.5 text-center">
                        <ComparisonCell value={row.enterprise} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 4. Distinctive Dark Navy Enterprise Section ──────────────────── */}
      <section
        id="enterprise"
        data-testid="enterprise-section"
        className="relative scroll-mt-20 overflow-hidden bg-navy-950 py-20 text-white sm:py-24"
      >
        <div className="pointer-events-none absolute inset-0 dotgrid opacity-25" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-kaaty-500/60 to-transparent" />

        <Container className="relative">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Eyebrow className="bg-white/10 text-kaaty-300 ring-white/15">
                  KAATY Enterprise
                </Eyebrow>
                <h2 className="mt-5 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-extrabold leading-[1.1] tracking-[-.025em] text-white">
                  Built for multi-outlet chains, campuses &amp; hospitality groups
                </h2>
                <p className="mt-4 text-[16px] leading-relaxed text-navy-300">
                  Custom commercial terms scoped around your outlet count, operational workflows,
                  integrations, and support policy. No public price—talk to our team for a tailored
                  proposal.
                </p>
              </div>
              <div className="shrink-0">
                <Button as="a" href="/enterprise" size="lg" icon="arrow-right">
                  Contact Enterprise Sales
                </Button>
              </div>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {ENTERPRISE_CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-colors duration-200 hover:border-kaaty-500/40 hover:bg-white/[0.06]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-kaaty-500/15 text-kaaty-400">
                    <Icon name={cap.icon} size={18} />
                  </span>
                  <h3 className="mt-4 font-display text-[14.5px] font-bold leading-snug text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-navy-300">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-8 text-[12.5px] text-navy-400">
              Enterprise features, integrations, implementation timelines, and priority support
              terms are confirmed in writing as part of your agreed rollout scope and support
              policy.
            </p>
          </div>
        </Container>
      </section>

      {/* ── 5. Billing Transparency Notes & FAQs ─────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-4 md:grid-cols-3">
              {BILLING_NOTES.map((note) => (
                <div
                  key={note.title}
                  className="rounded-2xl border border-navy-200 bg-navy-50/40 p-5"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-kaaty-600 ring-1 ring-inset ring-navy-200">
                      <Icon name={note.icon} size={16} />
                    </span>
                    <h3 className="font-display text-[14.5px] font-bold text-navy">{note.title}</h3>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-navy-500">
                    {note.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mx-auto mt-16 max-w-3xl">
              <h2 className="text-center font-display text-[clamp(1.6rem,3vw,2.2rem)] font-extrabold tracking-[-.025em] text-navy">
                Frequently asked questions
              </h2>
              <div className="mt-8 divide-y divide-navy-200 rounded-2xl border border-navy-200 bg-white">
                {PRICING_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenFaq(isOpen ? null : idx)
                          if (!isOpen) {
                            trackEvent('faq_expand', { faq_question: item.q })
                          }
                        }}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-[15px] font-bold text-navy transition-colors hover:text-kaaty-600 cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <Icon
                          name="chevron-down"
                          size={18}
                          className={`shrink-0 text-navy-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-kaaty-500' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-[14px] leading-relaxed text-navy-500">
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Mobile Sticky Summary Bar ────────────────────────────────────── */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-200 bg-white/95 px-4 py-3 shadow-[0_-8px_30px_-16px_rgba(16,24,40,.28)] backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-display text-[20px] font-extrabold text-navy tabular-nums">
                {formatINR(pricing.monthlyTotal)}
              </span>
              <span className="text-[12px] font-medium text-navy-500">/outlet/mo</span>
            </div>
            <div className="truncate text-[11.5px] font-medium text-navy-500">
              {pricing.planLabel}
              {pricing.savings > 0 ? ` · Save ${formatINR(pricing.savings)}` : ' · excl. taxes'}
            </div>
          </div>

          <a
            href={pricing.selectedModules.length > 0 ? enquiryHref : '#configurator'}
            onClick={(e) => {
              e.preventDefault()
              if (pricing.selectedModules.length > 0) {
                handleRequestQuote()
              } else {
                scrollToConfigurator()
              }
            }}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-kaaty-500 px-4 font-display text-[13.5px] font-semibold text-white shadow-sm hover:bg-kaaty-600"
          >
            {pricing.selectedModules.length > 0 ? 'Request Quote' : 'Pick Modules'}
            <Icon name="arrow-right" size={14} />
          </a>
        </div>
      </div>
    </div>
  )
}

function ComparisonCell({
  value,
  highlight = false,
}: {
  value: boolean | string
  highlight?: boolean
}) {
  if (value === true) {
    return (
      <span
        className={`inline-grid h-6 w-6 place-items-center rounded-full ${
          highlight ? 'bg-kaaty-500 text-white' : 'bg-kaaty-50 text-kaaty-600'
        }`}
        role="img"
        aria-label="Included"
      >
        <Icon name="check" size={13} strokeWidth={3} />
      </span>
    )
  }
  if (value === false) {
    return (
      <span
        className="inline-grid h-6 w-6 place-items-center text-navy-300"
        role="img"
        aria-label="Not included"
      >
        <Icon name="minus" size={14} strokeWidth={2.5} />
      </span>
    )
  }
  return (
    <span
      className={`text-[12.5px] font-semibold ${highlight ? 'text-navy-900' : 'text-navy-600'}`}
    >
      {value}
    </span>
  )
}

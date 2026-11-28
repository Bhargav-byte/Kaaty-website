import React from 'react'
import { Container, Eyebrow, SectionHead, Button } from './Primitives'
import { Icon } from './Icon'
import { trackEvent } from '../lib/analytics'

import { FOUNDERS, type Founder } from '../data/founders'

const STATS = [
  { v: '0 sec', l: 'Counter-to-kitchen sync', icon: 'refresh-cw' },
  { v: '80%', l: 'Less queue wait time', icon: 'timer' },
  { v: '100%', l: 'UPI fraud screenshots blocked', icon: 'shield-check' },
  { v: '15+', l: 'Connected modules & products', icon: 'layers' },
]

const VALUES = [
  {
    icon: 'store',
    title: 'Physical Space First',
    desc: 'Engineered specifically for the real chaos of peak rush hours, counter noise, and lightning-fast customer flow in busy venues.',
  },
  {
    icon: 'refresh-cw',
    title: 'Zero Data Silos',
    desc: 'Every module — POS, KDS, Mobile App, QR Ordering, and Token Boards — shares a single real-time ledger with zero latency.',
  },
  {
    icon: 'cpu',
    title: 'Hardware Freedom',
    desc: 'Runs on standard Android devices, touch displays, Bluetooth, and network thermal printers with zero proprietary lock-in.',
  },
  {
    icon: 'code',
    title: 'Operator-Driven Innovation',
    desc: 'We build directly alongside campus canteens, food courts, and high-volume operators to deliver features they actually rely on daily.',
  },
]

function LinkedInButton({ href, name }: { href: string; name: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name}'s LinkedIn Profile`}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0A66C2] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0A66C2] focus:ring-offset-2"
    >
      <svg
        className="h-4 w-4 fill-current"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    </a>
  )
}

function PortraitCard({ founder, className = '' }: { founder: Founder; className?: string }) {
  const [imageError, setImageError] = React.useState(false)

  return (
    <div
      className={`relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] aspect-[4/5] overflow-hidden rounded-3xl border border-navy-100 bg-gradient-to-br from-navy-50/80 via-white to-navy-100/50 p-2 shadow-soft transition-all duration-300 hover:shadow-lift ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-navy-950 flex flex-col items-center justify-center">
        {!imageError ? (
          <img
            src={founder.image}
            alt={founder.name}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B0F17] via-[#111622] to-[#1A2234]">
            {/* Concentric dashed ring matching the reference modal design */}
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-dashed border-kaaty-500/40 bg-navy-900/40 p-3">
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-navy-900/90 shadow-inner ring-1 ring-white/10">
                <span className="font-display text-2xl font-extrabold tracking-widest text-white">
                  {founder.initials}
                </span>
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-kaaty-500" />
              </div>
            </div>

            <div className="mt-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-kaaty-400">
                Benvora & Kaaty
              </span>
              <div className="mt-1 font-display text-lg font-bold text-white">{founder.name}</div>
              <div className="mt-1 text-[12px] font-medium text-navy-300">{founder.roleShort}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function FounderModal({ founder, onClose }: { founder: Founder | null; onClose: () => void }) {
  React.useEffect(() => {
    if (!founder) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [founder, onClose])

  if (!founder) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="founder-modal-name"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 sm:p-6 lg:p-8"
    >
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#0D1117] p-6 shadow-2xl sm:p-8 lg:p-10 text-white animate-in fade-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-white/5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white sm:right-6 sm:top-6"
        >
          <Icon name="x" size={18} />
        </button>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr] lg:gap-10 items-start">
          {/* Left Column: Portrait Card */}
          <div className="flex flex-col items-center">
            <div className="relative aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#141A24] flex items-center justify-center shadow-lg">
              <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B0F17] via-[#111622] to-[#1A2234]">
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-dashed border-kaaty-500/40 bg-navy-900/40 p-3">
                  <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-navy-900/90 shadow-inner ring-1 ring-white/10">
                    <span className="font-display text-2xl font-extrabold tracking-widest text-white">
                      {founder.initials}
                    </span>
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-kaaty-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Details */}
          <div className="flex flex-col">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-zinc-400">
              {founder.company}
            </span>
            <span className="mt-1 text-[13px] font-bold uppercase tracking-wider text-kaaty-500">
              {founder.roleShort}
            </span>
            <h2
              id="founder-modal-name"
              className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              {founder.name}
            </h2>

            {/* Quote with left orange accent border */}
            <div className="my-4 border-l-2 border-kaaty-500 pl-4 py-0.5">
              <p className="italic text-[#F8E7C0] text-[14px] sm:text-[14.5px] leading-relaxed">
                "{founder.quote}"
              </p>
            </div>

            {/* Bio Paragraph */}
            <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-zinc-300">
              {founder.bio}
            </p>

            {/* Areas of Responsibility */}
            <div className="mt-6 pt-5 border-t border-white/10">
              <h3 className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-kaaty-500 mb-3">
                Areas of Responsibility
              </h3>
              <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                {founder.responsibilities.map((r, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-[13px] text-zinc-200">
                    <span className="text-kaaty-500 font-bold shrink-0">→</span>
                    <span>{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3 pt-5 border-t border-white/10">
              {founder.website && (
                <a
                  href={founder.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('cta_click', {
                      cta_text: 'Personal Website',
                      cta_target: founder.website,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-[12.5px] font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
                >
                  Personal Website ↗
                </a>
              )}
              <a
                href={founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('cta_click', {
                    cta_text: 'Founder LinkedIn',
                    cta_target: founder.linkedin,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-[12.5px] font-semibold text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function AboutUsPage({ onOpenJourney }: { onOpenJourney?: () => void }) {
  const [activeModalFounder, setActiveModalFounder] = React.useState<Founder | null>(null)
  const [internalJourneyOpen, setInternalJourneyOpen] = React.useState(false)
  const [bhargav, nishanth] = FOUNDERS

  return (
    <div className="bg-[#FFFFFF] text-navy">
      {/* ── 1. Hero Section (Compact & Editorial) ── */}
      <section className="relative overflow-hidden pt-[136px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-navy-100 bg-gradient-to-b from-navy-50/40 via-white to-white">
        <div className="pointer-events-none absolute inset-0 grid-bg grid-bg-fade opacity-70" />
        <Container className="relative text-center">
          <Eyebrow className="mx-auto">ABOUT KAATY</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-navy">
            Built for physical spaces. <span className="gradient-text">Engineered for speed.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-navy-600">
            Kaaty (by Benvora Groups Pvt. Ltd.) is a digital ordering and operations platform
            simplifying campus dining, food courts, and high-volume physical spaces.
          </p>
        </Container>
      </section>

      {/* ── 2. Founders Section (Petpooja-Style Alternating 2-Column Layout) ── */}
      <section id="founders" className="py-20 sm:py-28 lg:py-32">
        <Container>
          <div className="text-center">
            <Eyebrow className="mx-auto">LEADERSHIP</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3rem)] font-extrabold tracking-[-.025em] text-navy">
              Meet the <span className="gradient-text">Founders</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[16px] text-navy-500">
              The engineering and product direction powering an interconnected technology ecosystem
              for physical food businesses.
            </p>
          </div>

          <div className="mt-16 sm:mt-24 space-y-24 sm:space-y-32">
            {/* Row 1: Bhargav Pachikolla (Image Left, Content Right) */}
            <div className="reveal flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16 xl:gap-20">
              <div className="w-full lg:w-5/12 flex justify-center">
                <PortraitCard founder={bhargav} />
              </div>
              <div className="w-full lg:w-7/12 flex flex-col items-start text-left">
                <h3 className="font-display text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl tracking-tight">
                  {bhargav.name}
                </h3>
                <p className="mt-1.5 text-sm sm:text-[15px] font-semibold text-kaaty-600">
                  {bhargav.title}
                </p>

                {/* Social & Action Links */}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <LinkedInButton href={bhargav.linkedin} name={bhargav.name} />
                  {bhargav.website && (
                    <a
                      href={bhargav.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent('cta_click', {
                          cta_text: 'Personal Website',
                          cta_target: bhargav.website,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-white px-3.5 py-1.5 text-[12.5px] font-semibold text-navy-700 shadow-xs transition-colors hover:border-kaaty-300 hover:text-kaaty-600"
                    >
                      <span>Personal Website</span>
                      <span className="text-[11px] text-navy-400">↗</span>
                    </a>
                  )}
                  <button
                    onClick={() => {
                      setActiveModalFounder(bhargav)
                      trackEvent('cta_click', {
                        cta_text: 'View Responsibilities - Bhargav',
                      })
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-navy-50/70 px-3.5 py-1.5 text-[12.5px] font-semibold text-navy-700 transition-all hover:border-kaaty-200 hover:bg-kaaty-50 hover:text-kaaty-600"
                  >
                    <span>View Responsibilities</span>
                    <span className="text-[11px]">→</span>
                  </button>
                </div>

                <p className="mt-5 text-[15.5px] sm:text-[16px] leading-relaxed text-navy-600">
                  {bhargav.bio}
                </p>

                {/* Quote with 3px solid #FF6B00 left border */}
                <div className="mt-6 w-full border-l-[3px] border-kaaty-500 bg-kaaty-50/25 py-2.5 pl-4 sm:pl-5 rounded-r-xl">
                  <p className="text-[15px] sm:text-[16px] italic leading-relaxed text-navy-800">
                    "{bhargav.quote}"
                  </p>
                </div>
              </div>
            </div>

            {/* Row 2: Nishanth Mariyada (Content Left, Image Right) */}
            <div className="reveal flex flex-col items-center gap-10 lg:flex-row-reverse lg:items-center lg:gap-16 xl:gap-20">
              <div className="w-full lg:w-5/12 flex justify-center">
                <PortraitCard founder={nishanth} />
              </div>
              <div className="w-full lg:w-7/12 flex flex-col items-start text-left">
                <h3 className="font-display text-2xl font-extrabold text-navy sm:text-3xl lg:text-4xl tracking-tight">
                  {nishanth.name}
                </h3>
                <p className="mt-1.5 text-sm sm:text-[15px] font-semibold text-kaaty-600">
                  {nishanth.title}
                </p>

                {/* Social & Action Links */}
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <LinkedInButton href={nishanth.linkedin} name={nishanth.name} />
                  <button
                    onClick={() => {
                      setActiveModalFounder(nishanth)
                      trackEvent('cta_click', {
                        cta_text: 'View Responsibilities - Nishanth',
                      })
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 bg-navy-50/70 px-3.5 py-1.5 text-[12.5px] font-semibold text-navy-700 transition-all hover:border-kaaty-200 hover:bg-kaaty-50 hover:text-kaaty-600"
                  >
                    <span>View Responsibilities</span>
                    <span className="text-[11px]">→</span>
                  </button>
                </div>

                <p className="mt-5 text-[15.5px] sm:text-[16px] leading-relaxed text-navy-600">
                  {nishanth.bio}
                </p>

                {/* Quote with 3px solid #FF6B00 left border */}
                <div className="mt-6 w-full border-l-[3px] border-kaaty-500 bg-kaaty-50/25 py-2.5 pl-4 sm:pl-5 rounded-r-xl">
                  <p className="text-[15px] sm:text-[16px] italic leading-relaxed text-navy-800">
                    "{nishanth.quote}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 3. Campus Origins & Company Narrative ── */}
      <section className="border-y border-navy-100 bg-navy-50/40 py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div className="reveal">
              <Eyebrow>OUR STORY</Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.8vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-.025em] text-navy">
                Built From Real <span className="gradient-text">Campus Problems</span>
              </h2>
              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-navy-600">
                <p>
                  Kaaty started inside high-volume college campuses to solve real operational
                  stress: fake payment screenshots, long queues, and communication bottlenecks
                  between the front counter and the kitchen.
                </p>
                <p>
                  By engineering a real-time connected platform from day one, we completely
                  eliminated waiting times and plugged revenue leakage points.
                </p>
                <p>
                  Today, that same robust engine powers restaurants, cafes, multi-vendor food
                  courts, hotels, and educational institutions across the region — through a single,
                  complete food-tech ecosystem.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-3.5 shadow-xs">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-navy-900 text-white">
                    <Icon name="building-2" size={17} />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide text-navy-400">
                      A product by
                    </div>
                    <div className="font-display text-[15px] font-bold text-navy">
                      Benvora Groups Private Limited
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    if (onOpenJourney) {
                      onOpenJourney()
                    } else {
                      setInternalJourneyOpen(true)
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-2xl border border-kaaty-200 bg-kaaty-50/70 px-5 py-3.5 text-[14px] font-bold text-kaaty-700 transition-colors hover:bg-kaaty-100 shadow-xs"
                >
                  <span>Read Startup Journey Report</span>
                  <Icon name="arrow-right" size={15} />
                </button>
              </div>
            </div>

            <div className="reveal grid grid-cols-2 gap-4">
              {STATS.map((s, i) => (
                <div
                  key={s.l}
                  className={`rounded-2xl border border-navy-100 bg-white p-6 shadow-soft ${
                    i % 2 ? 'sm:mt-6' : ''
                  }`}
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-kaaty-50 text-kaaty-600 ring-1 ring-inset ring-kaaty-100">
                    <Icon name={s.icon} size={20} />
                  </span>
                  <div className="mt-4 font-display text-[clamp(1.7rem,3vw,2.2rem)] font-extrabold tracking-tight text-navy">
                    {s.v}
                  </div>
                  <div className="mt-1 text-[13.5px] font-medium leading-snug text-navy-500">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ── 4. Core Values & Architectural Principles ── */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHead
            eyebrow="OUR PRINCIPLES"
            title={
              <>
                Engineered for <span className="gradient-text">reliability</span>
              </>
            }
            sub="Four foundational principles guiding every product, integration, and architecture decision we make."
          />

          <div className="reveal mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="group rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-kaaty-200 hover:shadow-lift"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-kaaty-50 text-kaaty-600 ring-1 ring-inset ring-kaaty-100 transition-colors group-hover:bg-kaaty-500 group-hover:text-white">
                  <Icon name={v.icon} size={22} />
                </span>
                <h3 className="mt-5 font-display text-[17.5px] font-bold text-navy">{v.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-navy-500">{v.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 5. Bottom Demo CTA ── */}
      <section className="border-t border-navy-100 bg-navy-50/50 py-20 sm:py-24 text-center">
        <Container>
          <Eyebrow className="mx-auto">GET STARTED</Eyebrow>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold leading-[1.12] tracking-tight text-navy">
            Ready to experience Kaaty <span className="gradient-text">in action?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16px] text-navy-500">
            Book a free, tailored walkthrough to see how Kaaty eliminates queues, streamlines
            orders, and secures your revenue.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button as="a" href="/demo?source=about_cta" size="lg" icon="arrow-right">
              Book a Free Demo
            </Button>
            <Button as="a" href="/pricing" variant="outline" size="lg">
              View Plans & Pricing
            </Button>
          </div>
        </Container>
      </section>

      {/* ── Interactive Modal for Founder Details & Responsibilities ── */}
      <FounderModal founder={activeModalFounder} onClose={() => setActiveModalFounder(null)} />

      {/* ── Startup Journey Report Modal ── */}
      {internalJourneyOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12">
          <div
            className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setInternalJourneyOpen(false)}
          />
          <div className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-navy-100 px-6 py-4 sm:px-8">
              <h2 className="font-display text-[18px] font-bold text-navy">
                Startup Journey Report
              </h2>
              <button
                onClick={() => setInternalJourneyOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-navy-50 text-navy-500 transition-colors hover:bg-navy-100 hover:text-navy-900"
              >
                <Icon name="x" size={20} />
              </button>
            </div>

            <div className="overflow-y-auto p-6 sm:p-10">
              <div className="mb-10 text-center">
                <Eyebrow className="mx-auto">Our Story</Eyebrow>
                <h1 className="mx-auto mt-4 font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-[1.1] tracking-[-.03em] text-navy">
                  The Story Behind <span className="gradient-text">Kaaty</span>
                </h1>
                <p className="mx-auto mt-4 max-w-2xl text-[16px] text-navy-500 sm:text-[18px]">
                  From Solving College Canteen Queues to Building India's Smart Campus Ecosystem.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4 text-[14px] text-navy-400 sm:gap-6">
                  <div className="flex items-center gap-2">
                    <Icon name="user" size={16} />
                    <span>Founders: Bhargav P. & Nishanth M.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="calendar" size={16} />
                    <span>Aug 2026</span>
                  </div>
                </div>
              </div>

              <div className="prose prose-lg mx-auto prose-headings:font-display prose-headings:font-bold prose-h2:text-navy prose-p:text-navy-600 prose-li:text-navy-600">
                <h2>The Problem</h2>
                <p>
                  Every successful startup begins with a problem, and KAATY is no exception. The
                  idea emerged from a simple everyday experience shared by thousands of college
                  students. During their first year at KG Reddy College of Engineering and
                  Technology, the founding team regularly experienced long queues at the college
                  canteen. This daily inconvenience prompted a simple but powerful question:{' '}
                  <em>
                    "Why should students spend their valuable break time standing in queues just to
                    order food?"
                  </em>
                </p>

                <h2>Our Solution Evolution</h2>
                <p>
                  This realization transformed KAATY from a basic ordering application into a
                  comprehensive SaaS solution capable of managing every stage of the food service
                  process. What started as a paper prototype evolved through:
                </p>
                <ul>
                  <li>
                    <strong>Phase 1:</strong> A simple Android app to view menus and order.
                  </li>
                  <li>
                    <strong>Phase 2:</strong> Adding a dashboard for the canteen staff to accept
                    orders.
                  </li>
                  <li>
                    <strong>Phase 3:</strong> Integrating a Kitchen Display System (KDS) to
                    eliminate paper tokens.
                  </li>
                  <li>
                    <strong>Phase 4:</strong> Developing Vendor Dashboards and Business Analytics
                    for administrators.
                  </li>
                </ul>

                <h2>Pilot Deployment & Validation</h2>
                <p>
                  The pilot deployment at KG Reddy College of Engineering and Technology provided
                  crucial validation for our ecosystem:
                </p>
                <ul>
                  <li>
                    Observed a <strong>40% reduction</strong> in average queue waiting time.
                  </li>
                  <li>
                    Over <strong>70% of regular canteen users</strong> transitioned to the digital
                    platform within the first month.
                  </li>
                  <li>Canteen staff reported significantly fewer errors in order preparation.</li>
                </ul>

                <h2>Looking Ahead</h2>
                <p>
                  Today, KAATY is more than just a food-ordering app; it is a testament to the power
                  of student-led innovation. With a validated pilot, a robust technology stack, and
                  a clear vision for the future, KAATY is poised to lead the digital transformation
                  of educational ecosystems nationwide, building the true "Smart Campus OS".
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AboutUsPage

import React from 'react'
import { Container, Eyebrow, SectionHead, Button } from './Primitives'
import { Icon } from './Icon'
import { StartupJourneyModal } from './StartupJourneyModal'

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
      aria-label={`${name} on LinkedIn`}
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
  const descriptiveAlt =
    founder.name === 'Bhargav Pachikolla'
      ? 'Bhargav Pachikolla, Co-Founder and Managing Director of KAATY and Benvora Groups Pvt. Ltd.'
      : 'Nishanth Mariyada, Co-Founder and Director of KAATY and Benvora Groups Pvt. Ltd.'

  return (
    <div
      className={`relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px] aspect-[4/5] overflow-hidden rounded-3xl border border-gray-200/80 bg-gray-50/80 p-2.5 shadow-soft transition-all duration-300 hover:shadow-lift ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gray-100 border border-gray-200 flex flex-col items-center justify-center">
        {!imageError ? (
          <img
            src={founder.image}
            alt={descriptiveAlt}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gray-100">
            {/* Concentric dashed ring with clean light theme styling */}
            <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-dashed border-gray-300 bg-white/70 p-3 shadow-xs">
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-gray-200/80">
                <span className="font-display text-2xl font-extrabold tracking-widest text-navy">
                  {founder.initials}
                </span>
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-kaaty-500" />
              </div>
            </div>

            <div className="mt-6">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-kaaty-600">
                Benvora &amp; Kaaty
              </span>
              <div className="mt-1 font-display text-lg font-bold text-navy">{founder.name}</div>
              <div className="mt-1 text-[12px] font-medium text-navy-500">{founder.roleShort}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function AboutUsPage({ onOpenJourney }: { onOpenJourney?: () => void }) {
  const [internalJourneyOpen, setInternalJourneyOpen] = React.useState(false)
  const [bhargav, nishanth] = FOUNDERS

  return (
    <main className="bg-[#FFFFFF] text-navy">
      {/* ── 1. Hero Section (Single H1 & Semantic Layout) ── */}
      <section className="relative overflow-hidden pt-[136px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-navy-100 bg-gradient-to-b from-navy-50/40 via-white to-white">
        <div className="pointer-events-none absolute inset-0 grid-bg grid-bg-fade opacity-70" />
        <Container className="relative text-center">
          <Eyebrow className="mx-auto">ABOUT KAATY</Eyebrow>
          <h1 className="mx-auto mt-5 max-w-4xl font-display text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-navy">
            The Story Behind <span className="gradient-text">KAATY</span>
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-navy-600">
            Built for physical spaces. Engineered for speed. KAATY (by Benvora Groups Pvt. Ltd., a
            Hyderabad food-tech startup) is a campus canteen ordering app and physical EPOS
            ecosystem founded by Bhargav Pachikolla and Nishanth Mariyada, powering college canteen
            POS operations, food courts, and high-volume dining spaces.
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
            <article className="reveal flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-16 xl:gap-20">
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

                {/* Social Links */}
                <div className="mt-4 flex items-center">
                  <LinkedInButton href={bhargav.linkedin} name={bhargav.name} />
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
            </article>

            {/* Row 2: Nishanth Mariyada (Content Left, Image Right) */}
            <article className="reveal flex flex-col items-center gap-10 lg:flex-row-reverse lg:items-center lg:gap-16 xl:gap-20">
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

                {/* Social Links */}
                <div className="mt-4 flex items-center">
                  <LinkedInButton href={nishanth.linkedin} name={nishanth.name} />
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
            </article>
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
                Our <span className="gradient-text">Journey</span>
              </h2>
              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-navy-600">
                <p>
                  KAATY started inside high-volume college campuses to solve real operational
                  stress: fake payment screenshots, long queues, and communication bottlenecks
                  between the front billing counter and the kitchen.
                </p>
                <p>
                  By engineering a real-time connected EPOS platform with integrated Kitchen Display
                  Systems (KDS) and live digital token boards, we eliminated waiting times and
                  plugged revenue leakage points.
                </p>
                <p>
                  Today, that same robust engine powers college canteens, food court EPOS networks,
                  cafes, and busy quick-service restaurants across Hyderabad and India — all through
                  a single, unified technology ecosystem.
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
                One Ecosystem. <span className="gradient-text">Every Counter.</span>
              </>
            }
            sub="Four foundational principles guiding every product, integration, and architecture decision we make."
          />

          <div className="reveal mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <article
                key={v.title}
                className="group rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-kaaty-200 hover:shadow-lift"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-kaaty-50 text-kaaty-600 ring-1 ring-inset ring-kaaty-100 transition-colors group-hover:bg-kaaty-500 group-hover:text-white">
                  <Icon name={v.icon} size={22} />
                </span>
                <h3 className="mt-5 font-display text-[17.5px] font-bold text-navy">{v.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-navy-500">{v.desc}</p>
              </article>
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

      {/* ── Startup Journey Report Modal ── */}
      <StartupJourneyModal
        isOpen={internalJourneyOpen}
        onClose={() => setInternalJourneyOpen(false)}
      />
    </main>
  )
}

export default AboutUsPage

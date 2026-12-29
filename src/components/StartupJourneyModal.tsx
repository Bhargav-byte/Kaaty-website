import React from 'react'
import { Eyebrow } from './Primitives'
import { Icon } from './Icon'

export type StartupJourneyModalProps = {
  isOpen: boolean
  onClose: () => void
}

const TIMELINE_MILESTONES = [
  {
    date: 'April 24, 2025',
    tag: 'THE SPARK',
    title: 'The Everyday Frustration That Started It All',
    icon: 'clock',
    content:
      'KAATY’s journey began with a familiar, frustrating experience: Bhargav spent nearly 40 minutes waiting in a crowded canteen queue just to get lunch. A few days later, while discussing the everyday chaos of rush-hour meal breaks over casual canteen conversation with Nishanth, the frustration crystallized into an ambitious question: What if customers could browse live menus, place orders, and pay ahead of time to eliminate queue wait times entirely?',
  },
  {
    date: 'May 1, 2025',
    tag: 'FOUNDATION',
    title: 'Official Project Begins',
    icon: 'pencil',
    content:
      'Bhargav Pachikolla and Nishanth Mariyada officially partnered to turn the idea into a serious technology platform. Bhargav initially sketched the entire concept in his notebook—mapping out the interconnectivity between customer ordering, front-counter billing, and back-of-house kitchen preparation. Those initial notebook blueprints laid the architectural foundation for the KAATY platform.',
  },
  {
    date: 'May 2025',
    tag: 'PROTOTYPE',
    title: 'First Working Prototype & Initial Test Runs',
    icon: 'smartphone',
    content:
      'Driven by urgent momentum, the founding team engineered and launched the first working prototype within the first 20 days of development. By the end of May, initial test runs were underway to evaluate how the software handled live ordering, payment handoffs, and menu states under practical conditions.',
  },
  {
    date: 'Summer 2025 – Early 2026',
    tag: 'PIVOTAL LEARNING',
    title: 'On-Site Testing & The 3 Kitchen Iterations',
    icon: 'chef-hat',
    isSpotlight: true,
    content:
      'Deploying in an active food-service environment immediately proved that software designed in theory does not always survive the reality of kitchen operations. Ambient noise, heat, counter steam, and rapid rush-hour orders broke standard UI assumptions. Rather than forcing kitchen staff to adapt to rigid software, the team embedded themselves directly on-site, observing physical working patterns and gathering raw operator feedback. Over three major design iterations, the kitchen interface was completely re-architected.',
    iterations: [
      {
        num: '01',
        title: 'Initial List View',
        status: 'Retired',
        desc: 'Standard vertical list of incoming tickets. Required excessive scrolling and tapping, creating bottlenecks during rush periods.',
      },
      {
        num: '02',
        title: 'Card-Based State Machine',
        status: 'Refined',
        desc: 'Grouped orders into discrete cards. Improved organization, but lacked quick-glance visual urgency and kitchen auditory cues.',
      },
      {
        num: '03',
        title: 'Ergonomic Kitchen Workflow',
        status: 'The Breakthrough',
        desc: 'High-contrast glanceable columns, single-tap ticket advancement, color-coded urgency, and zero-latency sync. It succeeded in high-pressure kitchen operations and became the foundation of KAATY KDS.',
      },
    ],
  },
  {
    date: 'April 2, 2026',
    tag: 'MAJOR MILESTONE',
    title: 'First Live Deployment',
    icon: 'rocket',
    content:
      'On April 2, 2026, KAATY achieved its first live, real-world deployment. This landmark milestone represented the successful transition from prototype experimentation and rigorous on-site testing into full, day-to-day production operations in a busy food-service environment.',
  },
  {
    date: 'August – November 2026',
    tag: 'EXPANSION',
    title: 'App Store & Play Store Launches',
    icon: 'globe',
    content:
      'During this pivotal phase, KAATY expanded its reach by launching native applications across the Google Play Store and Apple App Store. This marked a vital leap forward in opening the platform to a wider audience, enabling seamless ordering, digital wallet passes, and real-time push status alerts across mobile ecosystems.',
  },
]

const ECOSYSTEM_PRODUCTS = [
  {
    name: 'KAATY Student',
    role: 'Mobile & Web Ordering',
    icon: 'smartphone',
    desc: 'Mobile and web-based ordering, digital payments, live order preparation tracking, and instant tokens.',
  },
  {
    name: 'KAATY POS',
    role: 'Counter & Cashier',
    icon: 'monitor',
    desc: 'High-speed counter point-of-sale, rapid billing, split payments, and offline-resilient register operations.',
  },
  {
    name: 'KAATY KDS',
    role: 'Kitchen Display System',
    icon: 'chef-hat',
    desc: 'Ergonomic kitchen display engineered for kitchen staff, glanceable ticket progression, and prep pacing.',
  },
  {
    name: 'KAATY Token Board',
    role: 'Pickup Screen',
    icon: 'tv',
    desc: 'Public high-contrast digital token and pickup display eliminating physical crowd bottlenecks at the counter.',
  },
  {
    name: 'KAATY Vendor',
    role: 'Stall & Outlet App',
    icon: 'store',
    desc: 'Lightweight mobile stall management, real-time item 86’ing, stock visibility, and instant menu updates.',
  },
  {
    name: 'KAATY Business',
    role: 'Analytics & Insights',
    icon: 'bar-chart-3',
    desc: 'Remote owner intelligence, hourly order rush analytics, inventory consumption, and automated settlements.',
  },
  {
    name: 'KAATY Admin',
    role: 'Centralized Control',
    icon: 'settings-2',
    desc: 'Comprehensive multi-outlet control, enterprise configuration, centralized menu catalog, and auditing.',
  },
]

const TARGET_SECTORS = [
  { name: 'College Canteens', icon: 'graduation-cap' },
  { name: 'Food Courts & QSRs', icon: 'utensils' },
  { name: 'Restaurants & Cafes', icon: 'coffee' },
  { name: 'Hotels & Hospitality', icon: 'building-2' },
  { name: 'Hospitals & Medical Centers', icon: 'shield-check' },
  { name: 'Commercial & Transit Hubs', icon: 'layers' },
]

export function StartupJourneyModal({ isOpen, onClose }: StartupJourneyModalProps) {
  React.useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="journey-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 md:p-10"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Container */}
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl border border-navy-100 text-navy animate-in zoom-in-95 fade-in duration-200">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-navy-100 bg-white/95 px-6 py-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-kaaty-50 text-kaaty-600 ring-1 ring-inset ring-kaaty-200/60">
              <Icon name="rocket" size={16} />
            </span>
            <div>
              <h2 className="font-display text-[16px] sm:text-[17px] font-bold text-navy leading-tight">
                Startup Journey Report
              </h2>
              <p className="text-[12px] font-medium text-navy-400">
                The authentic timeline behind KAATY
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close Startup Journey Report"
            className="grid h-9 w-9 place-items-center rounded-full bg-navy-50 text-navy-500 transition-colors hover:bg-navy-100 hover:text-navy-900 focus:outline-none focus:ring-2 focus:ring-kaaty-500"
          >
            <Icon name="x" size={18} />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto px-6 py-8 sm:px-10 sm:py-12 space-y-14">
          {/* ── 1. Hero Section ── */}
          <div className="text-center">
            <Eyebrow className="mx-auto">STARTUP JOURNEY</Eyebrow>
            <h1
              id="journey-modal-title"
              className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2rem,4.2vw,3rem)] font-extrabold leading-[1.1] tracking-[-.03em] text-navy"
            >
              The Story Behind <span className="gradient-text">KAATY</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[16px] sm:text-[17.5px] leading-relaxed text-navy-600">
              From an everyday 40-minute canteen queue to a connected EPOS ecosystem engineered
              around the real-world operational rhythms of physical food businesses.
            </p>

            {/* Metadata Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 text-[13px] text-navy-500">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-navy-50/70 px-3.5 py-1.5 font-medium">
                <Icon name="user" size={14} className="text-kaaty-500" />
                <span>Founders: Bhargav Pachikolla &amp; Nishanth Mariyada</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-navy-100 bg-navy-50/70 px-3.5 py-1.5 font-medium">
                <Icon name="calendar" size={14} className="text-kaaty-500" />
                <span>April 2025 – Present</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-kaaty-200 bg-kaaty-50/80 px-3.5 py-1.5 font-semibold text-kaaty-700">
                <Icon name="check-circle-2" size={14} className="text-kaaty-600" />
                <span>Production Ecosystem</span>
              </span>
            </div>
          </div>

          {/* ── 2. Milestone Chronological Timeline ── */}
          <div className="relative">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-kaaty-600">
                  CHRONOLOGY
                </span>
                <h3 className="font-display text-2xl font-extrabold text-navy tracking-tight mt-0.5">
                  Milestones That Shaped Our Platform
                </h3>
              </div>
            </div>

            {/* Timeline Vertical Track */}
            <div className="relative border-l-2 border-navy-100 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-10">
              {TIMELINE_MILESTONES.map((item, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Node Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full border-2 border-white bg-kaaty-500 text-white shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </div>

                  {/* Milestone Card */}
                  <div
                    className={`rounded-2xl border transition-all duration-300 ${
                      item.isSpotlight
                        ? 'border-kaaty-200 bg-gradient-to-br from-kaaty-50/40 via-white to-kaaty-50/20 p-6 sm:p-7 shadow-soft'
                        : 'border-navy-100 bg-white p-5 sm:p-6 shadow-xs hover:border-navy-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-bold tracking-wider text-kaaty-600 uppercase">
                          {item.date}
                        </span>
                        <span className="text-navy-300">•</span>
                        <span className="rounded-full bg-navy-100/70 px-2.5 py-0.5 text-[11px] font-semibold text-navy-600 uppercase tracking-wider">
                          {item.tag}
                        </span>
                      </div>
                    </div>

                    <h4 className="mt-2.5 font-display text-[18px] sm:text-[19px] font-bold text-navy leading-snug">
                      {item.title}
                    </h4>

                    <p className="mt-2.5 text-[14.5px] sm:text-[15px] leading-relaxed text-navy-600">
                      {item.content}
                    </p>

                    {/* Spotlight: 3 Kitchen Iterations */}
                    {item.iterations && (
                      <div className="mt-6 pt-5 border-t border-kaaty-200/80">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[12px] font-bold uppercase tracking-wider text-navy-700">
                            The 3 Design Iterations Built With Kitchen Staff
                          </span>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-3">
                          {item.iterations.map((iter) => (
                            <div
                              key={iter.num}
                              className={`rounded-xl p-4 border transition-all ${
                                iter.status === 'The Breakthrough'
                                  ? 'border-kaaty-300 bg-white shadow-soft ring-1 ring-kaaty-200'
                                  : 'border-navy-100 bg-navy-50/40'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-display text-[13px] font-extrabold text-navy-400">
                                  #{iter.num}
                                </span>
                                <span
                                  className={`rounded-md px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wide ${
                                    iter.status === 'The Breakthrough'
                                      ? 'bg-kaaty-500 text-white'
                                      : 'bg-navy-200/70 text-navy-600'
                                  }`}
                                >
                                  {iter.status}
                                </span>
                              </div>
                              <h5 className="mt-2 font-display text-[14px] font-bold text-navy">
                                {iter.title}
                              </h5>
                              <p className="mt-1 text-[12.5px] leading-relaxed text-navy-500">
                                {iter.desc}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── 3. Product Ecosystem ── */}
          <div className="rounded-3xl border border-navy-100 bg-navy-50/30 p-6 sm:p-8">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-kaaty-600">
                ECOSYSTEM EVOLUTION
              </span>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-navy tracking-tight sm:text-3xl">
                From One App to a Unified EPOS Ecosystem
              </h3>
              <p className="mt-2.5 text-[14.5px] text-navy-600 leading-relaxed">
                KAATY evolved from an initial canteen ordering tool into a multi-device SaaS
                ecosystem. Each product serves a dedicated operational role, seamlessly synchronized
                over a shared real-time ledger.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ECOSYSTEM_PRODUCTS.map((prod) => (
                <div
                  key={prod.name}
                  className="rounded-2xl border border-navy-100 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-kaaty-200 hover:shadow-soft"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-kaaty-50 text-kaaty-600 ring-1 ring-inset ring-kaaty-200/70">
                      <Icon name={prod.icon} size={19} />
                    </span>
                    <div>
                      <h4 className="font-display text-[15.5px] font-bold text-navy leading-tight">
                        {prod.name}
                      </h4>
                      <span className="text-[11.5px] font-semibold text-kaaty-600">
                        {prod.role}
                      </span>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-relaxed text-navy-600">{prod.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── 4. Current & Long-Term Vision ── */}
          <div>
            <div className="text-center max-w-2xl mx-auto mb-6">
              <span className="text-[11.5px] font-bold uppercase tracking-[0.16em] text-kaaty-600">
                OUR HORIZON
              </span>
              <h3 className="mt-1 font-display text-2xl font-extrabold text-navy tracking-tight sm:text-3xl">
                Infrastructure for High-Volume Physical Spaces
              </h3>
              <p className="mt-2.5 text-[14.5px] text-navy-600 leading-relaxed">
                KAATY is no longer limited to campus dining halls. Our architecture is engineered to
                power high-volume, on-premise ordering and kitchen throughput wherever physical
                spaces serve food.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {TARGET_SECTORS.map((sec) => (
                <div
                  key={sec.name}
                  className="flex items-center gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3 shadow-xs"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy-50 text-navy-600 shrink-0">
                    <Icon name={sec.icon} size={16} />
                  </span>
                  <span className="text-[13.5px] font-semibold text-navy-800 leading-snug">
                    {sec.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── 5. Final Closing Message ── */}
          <div className="relative overflow-hidden rounded-3xl border border-kaaty-200 bg-gradient-to-br from-kaaty-50/50 via-white to-kaaty-50/30 p-8 sm:p-10 text-center shadow-soft">
            <div className="mx-auto max-w-2xl space-y-4">
              <p className="font-display text-[17px] sm:text-[19px] italic leading-relaxed text-navy-800 font-medium">
                “We started with a simple problem. We learned through real-world experience, evolved
                through continuous improvements, and built something much bigger.
              </p>
              <p className="font-display text-[17px] sm:text-[19px] italic leading-relaxed text-navy-800 font-medium">
                We didn’t just build an application. We built an ecosystem around how food services
                actually work.”
              </p>

              <div className="pt-4 border-t border-kaaty-200/80">
                <div className="font-display text-[19px] sm:text-[21px] font-extrabold text-navy tracking-tight">
                  KAATY — <span className="text-kaaty-600">Campus Food, Made Easier.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StartupJourneyModal

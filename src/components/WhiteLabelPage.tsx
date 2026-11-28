import React from 'react'
import { Container, Button, SectionHead, Eyebrow } from './Primitives'
import { Icon } from './Icon'

const CUSTOMIZATION_CARDS = [
  {
    icon: 'smartphone',
    title: 'Branded Customer App & Web Ordering',
    badge: 'Guest Facing',
    desc: 'Your logo, brand colors, custom domain, and Play Store / App Store presence.',
    points: [
      'Native Android & iOS apps published under your brand or developer account',
      'Custom web ordering domain (e.g., order.yourbrand.com) with SSL',
      'Branded digital wallet, loyalty points & promotional push notifications',
      'Direct checkout via UPI QR, credit/debit cards & net banking',
    ],
  },
  {
    icon: 'layout-dashboard',
    title: 'End-to-End Counter & Kitchen Stack',
    badge: 'Operations',
    desc: 'Fully integrated POS billing, Kitchen Display System (KDS), and digital token boards.',
    points: [
      'High-speed touch POS with custom thermal receipt headers & QR branding',
      'Multi-station KDS routing (Bar, Grill, Pantry, Main Kitchen)',
      'Color-coded prep timers, ticket bump verification & sound alerts',
      'Dynamic TV token boards displaying live Preparing vs. Ready orders',
    ],
  },
  {
    icon: 'settings-2',
    title: 'Custom Outlet Workflows',
    badge: 'Floor & Kitchen',
    desc: 'Tailored menus, multi-counter routing, table/room QR ordering (for hotels), and split settlements.',
    points: [
      'In-room QR dining for hotels with automated room & folio charge posting',
      'Multi-counter and department ordering with split bill printing',
      'Automated tenant & vendor payout splits for multi-brand spaces',
      'Timed dynamic menus, happy hours & real-time inventory 86ing',
    ],
  },
  {
    icon: 'shield-check',
    title: 'Dedicated Deployment & Support',
    badge: 'Turnkey SLA',
    desc: 'Fast onboarding, hardware integration (ePOS & thermal printers), and ongoing engineering support.',
    points: [
      'Turnkey compatibility with Pine Labs, Sunmi & standard ESC/POS printers',
      '99.9% uptime architecture with local offline contingency mode',
      'Dedicated technical account manager & engineer on-call during rushes',
      'Custom API webhooks, ERP integrations & scheduled automated reports',
    ],
  },
]

const BUILT_FOR_VERTICALS = [
  {
    icon: 'bed-double',
    title: 'Hotel Chains & Resorts',
    tag: 'Hospitality',
    desc: 'In-room QR dining with room charge posting, pool bar ordering, banquet management, and multi-kitchen coordination across sprawling properties.',
    features: [
      'Room & table QR ordering',
      'PMS room folio charge sync',
      'Multi-outlet central menu control',
      'Poolside & patio mobile POS',
    ],
  },
  {
    icon: 'utensils-crossed',
    title: 'Multi-Outlet Restaurants',
    tag: 'Chains & Franchises',
    desc: 'Unified brand identity across dozens of locations with centralized menu updates, shared loyalty rewards, and outlet-level performance benchmarking.',
    features: [
      'Your own App Store & Play Store apps',
      'Centralized recipe & menu management',
      'Chain-wide customer loyalty engine',
      'Consolidated revenue analytics',
    ],
  },
  {
    icon: 'building-2',
    title: 'Corporate Cafeterias',
    tag: 'Tech Parks & Offices',
    desc: 'Massive peak-hour throughput with employee meal allowances, badge scanning, multi-vendor vendor settlements, and zero queue delays.',
    features: [
      'Employee badge & subsidy allowances',
      'Multi-counter grab-and-go kiosks',
      'Vendor revenue split automation',
      'Pre-scheduled lunch pickup slots',
    ],
  },
  {
    icon: 'graduation-cap',
    title: 'Large University Campuses',
    tag: 'Education Dining',
    desc: 'Conquer the 15-minute lecture break rush with mobile pre-ordering, digital token screens, student prepaid wallets, and fraud-proof payment verification.',
    features: [
      'Campus-wide student food app',
      'Elimination of fake payment scams',
      'Multi-stall campus food court sync',
      'Peak rush 3-second billing speed',
    ],
  },
]

const ROLLOUT_STEPS = [
  {
    step: '01',
    title: 'Discovery & Workflow Blueprint',
    desc: 'Our solution architects map your floor layout, counter routing, tax rules, and brand guidelines into an end-to-end technical specification.',
  },
  {
    step: '02',
    title: 'Custom Skinning & Domain Setup',
    desc: 'We configure your color palette, typography, brand assets, custom subdomains (e.g., order.yourbrand.com), and mobile app build artifacts.',
  },
  {
    step: '03',
    title: 'Hardware Provisioning & Testing',
    desc: 'We connect your POS terminals, thermal printers, KDS tablets, and payment gateways with exhaustive on-site load and stress testing.',
  },
  {
    step: '04',
    title: 'Go-Live & Dedicated Engineering',
    desc: 'Your custom platform launches with on-site staff training, real-time monitoring during peak operational rushes, and ongoing 24/7 support.',
  },
]

export function WhiteLabelPage() {
  const [activeTab, setActiveTab] = React.useState<number>(0)

  return (
    <main className="bg-[#FFFFFF] text-navy">
      {/* ── 1. Hero Section ── */}
      <section className="relative overflow-hidden pt-[136px] pb-16 sm:pt-[152px] sm:pb-24 border-b border-navy-100 bg-gradient-to-b from-navy-50/50 via-white to-white">
        <div className="pointer-events-none absolute inset-0 grid-bg grid-bg-fade opacity-70" />
        <div className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-kaaty-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-0 h-96 w-96 rounded-full bg-navy-500/10 blur-3xl" />

        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center">
            <Eyebrow className="mx-auto">WHITE-LABEL & CUSTOM OUTLETS</Eyebrow>
            <h1 className="mx-auto mt-6 font-display text-[clamp(2.1rem,4.4vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-navy">
              Your Brand. Powered by{' '}
              <span className="gradient-text">KAATY's End-to-End Engine.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-[clamp(1.05rem,1.4vw,1.22rem)] leading-relaxed text-navy-600">
              Launch your own branded mobile ordering app, QR menu, POS billing, KDS, and digital
              token system—tailored for restaurants, hotels, resorts, and multi-outlet food chains.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                as="a"
                href="/demo?solution=white-label&source=white_label_hero"
                size="lg"
                icon="arrow-right"
              >
                Book a Custom Demo
              </Button>
              <Button
                as="a"
                href="https://wa.me/919392365308?text=Hi%20KAATY%20Team%2C%20we%20are%20looking%20for%20a%20custom%20white-label%20food-tech%20solution."
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="outline"
                icon="whatsapp"
              >
                Talk to Solution Architect
              </Button>
            </div>

            {/* Quick Badges */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-[13px] font-semibold text-navy-500">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-xs border border-navy-100">
                <Icon name="check-circle-2" size={15} className="text-kaaty-500" />
                iOS & Android Apps
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-xs border border-navy-100">
                <Icon name="check-circle-2" size={15} className="text-kaaty-500" />
                Custom Web Domain
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-xs border border-navy-100">
                <Icon name="check-circle-2" size={15} className="text-kaaty-500" />
                POS, KDS & Token Board
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 shadow-xs border border-navy-100">
                <Icon name="check-circle-2" size={15} className="text-kaaty-500" />
                Dedicated Engineering Support
              </span>
            </div>
          </div>

          {/* Interactive Visual Architecture Showcase */}
          <div className="reveal mt-16 rounded-3xl border border-navy-200/80 bg-white p-6 shadow-lift sm:p-10 lg:p-12">
            <div className="flex flex-col items-center justify-between gap-4 border-b border-navy-100 pb-8 sm:flex-row">
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-kaaty-600">
                  Full-Stack Architecture
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-navy sm:text-2xl">
                  One Unified Core. 100% Your Brand.
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'Consumer App',
                  'QR In-Room / Table',
                  'POS Counter',
                  'Kitchen KDS',
                  'Token TV',
                ].map((tab, idx) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(idx)}
                    className={`rounded-xl px-3.5 py-2 text-[13px] font-bold transition-all ${
                      activeTab === idx
                        ? 'bg-kaaty-500 text-white shadow-sm'
                        : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-1 text-[12px] font-bold text-kaaty-700">
                  <Icon name="palette" size={14} className="text-kaaty-500" />
                  White-Label Layer
                </div>
                <h4 className="font-display text-2xl font-extrabold text-navy">
                  {activeTab === 0 && 'Custom Branded Mobile Application'}
                  {activeTab === 1 && 'Instant QR Menu & In-Room Dining'}
                  {activeTab === 2 && 'Lightning-Fast Front Counter Billing'}
                  {activeTab === 3 && 'Kitchen Display & Multi-Station Routing'}
                  {activeTab === 4 && 'Digital Live Token Status Displays'}
                </h4>
                <p className="text-[15px] leading-relaxed text-navy-600">
                  {activeTab === 0 &&
                    'Your customers download your branded app directly from the Apple App Store or Google Play Store. Full push notifications, brand themes, loyalty points, and repeat ordering.'}
                  {activeTab === 1 &&
                    'Guests scan QR codes at restaurant tables or inside hotel rooms. Opens instantly on mobile browsers under your private domain (e.g. order.hotelname.com) with zero app download.'}
                  {activeTab === 2 &&
                    'Rugged touchscreen billing with 3-tap order entry, thermal printer integration, payment soundbox sync, and offline reliability during internet hiccups.'}
                  {activeTab === 3 &&
                    'Kitchen staff receive real-time digital tickets color-coded by wait time. Eliminates lost paper KOTs and synchronizes prep stations automatically.'}
                  {activeTab === 4 &&
                    'Full-screen smart TV displays keep waiting guests informed with live "Preparing" and "Ready for Pickup" queues, eliminating counter crowd anxiety.'}
                </p>

                <div className="pt-2">
                  <a
                    href="/demo?solution=white-label&source=white_label_showcase"
                    className="inline-flex items-center gap-2 text-[14px] font-bold text-kaaty-600 hover:text-kaaty-700"
                  >
                    <span>Request architecture consultation</span>
                    <Icon name="arrow-right" size={15} />
                  </a>
                </div>
              </div>

              <div className="relative rounded-2xl border border-navy-100 bg-gradient-to-br from-navy-900 to-navy-950 p-6 text-white shadow-soft lg:col-span-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-kaaty-500 text-white font-bold text-xs">
                      YB
                    </span>
                    <div>
                      <div className="text-[13px] font-bold text-white">Your Brand Identity</div>
                      <div className="text-[11px] text-navy-400">order.yourbrand.com</div>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400 ring-1 ring-inset ring-emerald-500/30">
                    Live Engine
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-[11px] font-semibold text-navy-400">Order Channel</div>
                    <div className="mt-1 text-sm font-bold text-white">
                      {activeTab === 0 && 'Native iOS / Android'}
                      {activeTab === 1 && 'Room & Table QR'}
                      {activeTab === 2 && 'Counter POS Terminal'}
                      {activeTab === 3 && 'Line 1 / Bar KDS'}
                      {activeTab === 4 && 'Smart TV Display'}
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                    <div className="text-[11px] font-semibold text-navy-400">Branding Scope</div>
                    <div className="mt-1 text-sm font-bold text-kaaty-400">100% White-Label</div>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-navy-300 leading-relaxed">
                  <span className="font-bold text-white">Turnkey Hardware Support:</span> Sunmi,
                  Pine Labs, PAX, Epson, and standard ESC/POS USB, Bluetooth, and LAN thermal
                  printers.
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. What You Can Customize (4-Card Grid) ── */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHead
            eyebrow="CUSTOMIZATION SUITE"
            title={
              <>
                Everything Tailored to <span className="gradient-text">Your Brand</span>
              </>
            }
            sub="From customer touchpoints to backend kitchen operations, every pixel and flow carries your visual identity and operational rules."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CUSTOMIZATION_CARDS.map((card) => (
              <article
                key={card.title}
                className="group flex flex-col justify-between rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-kaaty-300 hover:shadow-lift"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-50 text-kaaty-600 ring-1 ring-inset ring-kaaty-200/60 transition-colors group-hover:bg-kaaty-500 group-hover:text-white group-hover:ring-kaaty-500">
                      <Icon name={card.icon} size={22} />
                    </span>
                    <span className="rounded-full bg-navy-50 px-2.5 py-0.5 text-[11px] font-bold text-navy-500">
                      {card.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[18px] font-bold leading-snug text-navy">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-navy-500">{card.desc}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-navy-100 pt-5 text-[13px] text-navy-600">
                    {card.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Icon name="check" size={15} className="mt-0.5 shrink-0 text-kaaty-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-100/70">
                  <a
                    href="/demo?solution=white-label&source=custom_card"
                    className="inline-flex items-center gap-1.5 text-[13px] font-bold text-kaaty-600 transition-colors hover:text-kaaty-700"
                  >
                    <span>Explore custom setup</span>
                    <Icon name="arrow-right" size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 3. Who It's Built For (Enterprise Verticals) ── */}
      <section className="border-y border-navy-100 bg-navy-50/40 py-20 sm:py-28">
        <Container>
          <SectionHead
            eyebrow="TARGET VERTICALS"
            title={
              <>
                Who It's <span className="gradient-text">Built For</span>
              </>
            }
            sub="Engineered for enterprise operators and multi-counter spaces that require tailored workflows and complete brand ownership."
          />

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {BUILT_FOR_VERTICALS.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-navy-100 bg-white p-8 shadow-soft transition-all duration-300 hover:border-kaaty-200 hover:shadow-lift"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-kaaty-50 text-kaaty-600 ring-1 ring-inset ring-kaaty-100">
                      <Icon name={item.icon} size={22} />
                    </span>
                    <div>
                      <span className="text-[11.5px] font-bold uppercase tracking-wider text-kaaty-600">
                        {item.tag}
                      </span>
                      <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[15px] leading-relaxed text-navy-600">{item.desc}</p>

                <div className="mt-6 border-t border-navy-100 pt-5">
                  <div className="text-[12px] font-bold uppercase tracking-wider text-navy-400">
                    Included Capabilities
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {item.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-[13px] font-medium text-navy-700"
                      >
                        <Icon name="check-circle-2" size={15} className="text-kaaty-500 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 4. Rollout Roadmap ── */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHead
            eyebrow="ENGINEERING PROCESS"
            title={
              <>
                How Deployment <span className="gradient-text">Works</span>
              </>
            }
            sub="A disciplined 4-stage engineering sprint to take your custom branded food-tech ecosystem from discovery to high-volume go-live."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROLLOUT_STEPS.map((s) => (
              <div
                key={s.step}
                className="relative rounded-2xl border border-navy-100 bg-white p-7 shadow-soft"
              >
                <div className="font-display text-3xl font-extrabold text-kaaty-500">{s.step}</div>
                <h4 className="mt-4 font-display text-[17px] font-bold text-navy">{s.title}</h4>
                <p className="mt-2 text-[14px] leading-relaxed text-navy-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 5. Bottom CTA Banner ── */}
      <section className="border-t border-navy-100 bg-navy-50/50 py-20 sm:py-24 text-center">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-navy-950 p-8 text-center text-white shadow-glow sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute inset-0 dotgrid opacity-30" />
            <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-kaaty-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-kaaty-600/20 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <Eyebrow className="mx-auto bg-white/10 text-white ring-white/20">
                LET'S TALK ARCHITECTURE
              </Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.12] tracking-tight text-white">
                Need custom software for your outlet?{' '}
                <span className="gradient-text">Let's build it.</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-navy-300">
                Whether launching a signature mobile app for a 50-branch brand or unifying
                operations across a luxury resort, Kaaty delivers turnkey technology engineered for
                speed.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button
                  as="a"
                  href="/demo?solution=white-label&source=white_label_cta"
                  size="lg"
                  icon="arrow-right"
                >
                  Book a Free Demo
                </Button>
                <Button
                  as="a"
                  href="https://wa.me/919392365308?text=Hi%20KAATY%20Team%2C%20I%20would%20like%20to%20schedule%20a%20call%20regarding%20white-label%20software."
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                  variant="whatsapp"
                  icon="whatsapp"
                >
                  Schedule a Call
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default WhiteLabelPage

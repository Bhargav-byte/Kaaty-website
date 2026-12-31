import React from 'react'
import { Container, Button, SectionHead, Eyebrow } from './Primitives'
import { Icon } from './Icon'
import { ENTERPRISE_INTEGRATIONS, type IntegrationDetail } from '../data/integrationsData'

export type EnterpriseIntegrationPageProps = {
  slug: string
}

export function EnterpriseIntegrationPage({ slug }: EnterpriseIntegrationPageProps) {
  const d: IntegrationDetail | undefined = ENTERPRISE_INTEGRATIONS[slug]
  const [openFaq, setOpenFaq] = React.useState<number | null>(0)

  if (!d) {
    return (
      <div className="grid min-h-[60vh] place-items-center pt-28 text-center">
        <Container>
          <div className="font-display text-[72px] font-extrabold text-kaaty-500">404</div>
          <h1 className="mt-2 text-2xl font-bold text-navy">Integration Not Found</h1>
          <p className="mt-2 text-navy-500">
            The integration you are looking for does not exist or has been moved.
          </p>
          <div className="mt-6">
            <Button as="a" href="/" icon="arrow-left">
              Return Home
            </Button>
          </div>
        </Container>
      </div>
    )
  }

  const demoUrl = `/demo?integration=${d.slug}&source=integration_page`
  const whatsappUrl = `https://wa.me/919392365308?text=Hi%20KAATY%20Team%2C%20I%20would%20like%20to%20learn%20more%20about%20the%20${encodeURIComponent(
    d.name,
  )}%20integration.`

  // Related integrations in the same category
  const related = Object.values(ENTERPRISE_INTEGRATIONS).filter(
    (it) =>
      it.category === d.category &&
      it.slug !== d.slug &&
      it.slug !== 'swiggy' &&
      it.slug !== 'zomato',
  )

  return (
    <main className="bg-[#FFFFFF] text-navy">
      {/* ── 1. Hero Section: Partner Lockup & Value Pitch ── */}
      <section className="relative overflow-hidden pt-[136px] pb-16 sm:pt-[152px] sm:pb-24 border-b border-navy-100 bg-gradient-to-b from-navy-50/50 via-white to-white">
        <div className="pointer-events-none absolute inset-0 grid-bg grid-bg-fade opacity-70" />
        <div
          className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: d.dot }}
        />

        <Container className="relative">
          <div className="mx-auto max-w-4xl text-center">
            {/* Category Eyebrow */}
            <Eyebrow className="mx-auto">{d.category.toUpperCase()} INTEGRATION</Eyebrow>

            {/* Logo Lockup: KAATY × Partner */}
            <div className="mt-8 flex items-center justify-center gap-4 sm:gap-6">
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-white p-2 shadow-soft ring-1 ring-navy-100">
                <img
                  src="/logo.jpg"
                  alt="KAATY"
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-100/80 text-navy-400 font-bold text-lg">
                ×
              </div>

              <div
                className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl text-white shadow-soft p-3"
                style={{ backgroundColor: d.dot }}
              >
                <Icon name={d.icon} size={32} />
              </div>
            </div>

            <div className="mt-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-50 px-3 py-1 text-[12px] font-bold text-navy-600 ring-1 ring-inset ring-navy-200/60">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: d.dot }} />
                KAATY × {d.name} Certified Integration
              </span>
            </div>

            <h1 className="mx-auto mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] font-extrabold leading-[1.08] tracking-[-.03em] text-navy">
              {d.heroHeadline}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-navy-600">
              {d.heroSub}
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button as="a" href={demoUrl} size="lg" icon="arrow-right">
                Book a Free Demo
              </Button>
              <Button
                as="a"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="outline"
                icon="message-circle"
              >
                Talk to Integration Specialist
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* ── 2. How It Works (3-Step Automation Flow) ── */}
      <section className="py-20 sm:py-28 border-b border-navy-100">
        <Container>
          <SectionHead
            eyebrow="AUTOMATED SYNC"
            title={
              d.flowHeading ? (
                <span>{d.flowHeading}</span>
              ) : (
                <>
                  How It <span className="gradient-text">Works</span>
                </>
              )
            }
            sub={
              d.flowSub ||
              `Seamless end-to-end data synchronization between ${d.name} and the Kaaty ecosystem.`
            }
          />

          <div className="mt-16 grid gap-6 md:grid-cols-3 relative">
            {d.flow.map((st, i) => (
              <div
                key={st.step}
                className="relative flex flex-col justify-between rounded-2xl border border-navy-100 bg-white p-8 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-kaaty-300 hover:shadow-lift"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-extrabold text-kaaty-500">
                      {st.step}
                    </span>
                    <span className="rounded-full bg-navy-50 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-navy-600">
                      {st.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[18px] font-bold leading-snug text-navy">
                    {st.title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-navy-600">{st.desc}</p>
                </div>

                {i < d.flow.length - 1 && (
                  <div className="hidden md:block absolute -right-3.5 top-1/2 -translate-y-1/2 z-10">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-kaaty-50 text-kaaty-600 ring-1 ring-kaaty-200 shadow-xs">
                      <Icon name="arrow-right" size={13} />
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 3. Why Operators Love It (4-Card Grid) ── */}
      <section className="py-20 sm:py-28 bg-navy-50/40 border-b border-navy-100">
        <Container>
          <SectionHead
            eyebrow="OPERATIONAL ADVANTAGE"
            title={
              <>
                Why food operators trust <span className="gradient-text">{d.name} on Kaaty</span>
              </>
            }
            sub="Engineered to cut manual reconciliation, eliminate fraud, and speed up counter throughput."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {d.features.map((feat) => (
              <article
                key={feat.title}
                className="group flex flex-col justify-between rounded-2xl border border-navy-100 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-kaaty-300 hover:shadow-lift"
              >
                <div>
                  <span
                    className="grid h-12 w-12 place-items-center rounded-xl text-white shadow-xs"
                    style={{ backgroundColor: d.dot }}
                  >
                    <Icon name={feat.icon} size={22} />
                  </span>

                  <h3 className="mt-5 font-display text-[18px] font-bold leading-snug text-navy">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-navy-500">{feat.desc}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-navy-100 pt-5 text-[13px] text-navy-600">
                    {feat.points.map((pt, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Icon name="check" size={15} className="mt-0.5 shrink-0 text-kaaty-500" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* ── 4. Technical Capabilities & Specifications ── */}
      {d.capabilities && d.capabilities.length > 0 && (
        <section className="py-16 sm:py-24 border-b border-navy-100">
          <Container>
            <div className="mx-auto max-w-4xl rounded-2xl border border-navy-100 bg-white p-8 sm:p-10 shadow-soft">
              <div className="border-b border-navy-100 pb-5">
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-kaaty-600">
                  Technical Specifications
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-navy">
                  Integration Standards & Capabilities
                </h3>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {d.capabilities.map((cap) => (
                  <div
                    key={cap.label}
                    className="rounded-xl border border-navy-100 bg-navy-50/50 p-4"
                  >
                    <div className="text-[12px] font-semibold text-navy-400 uppercase tracking-wider">
                      {cap.label}
                    </div>
                    <div className="mt-1 text-[14.5px] font-bold text-navy">{cap.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* ── 5. Setup & Frequently Asked Questions ── */}
      <section className="py-20 sm:py-28 bg-white border-b border-navy-100">
        <Container>
          <SectionHead
            eyebrow="QUESTIONS & SETUP"
            title={
              <>
                Frequently Asked <span className="gradient-text">Questions</span>
              </>
            }
            sub={`Practical answers regarding setup, fees, and day-to-day operations with ${d.name}.`}
          />

          <div className="mx-auto mt-12 max-w-3xl divide-y divide-navy-100">
            {d.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={idx} className="py-5">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between text-left text-[17px] font-bold text-navy transition-colors hover:text-kaaty-600"
                  >
                    <span>{faq.q}</span>
                    <Icon
                      name={isOpen ? 'minus' : 'plus'}
                      size={18}
                      className="ml-4 shrink-0 text-kaaty-500"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-[15px] leading-relaxed text-navy-600">{faq.a}</p>
                  )}
                </div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* ── 6. Related Integrations ── */}
      {related.length > 0 && (
        <section className="py-16 sm:py-20 bg-navy-50/40 border-b border-navy-100">
          <Container>
            <div className="text-center">
              <span className="text-[12px] font-bold uppercase tracking-wider text-navy-400">
                Explore More
              </span>
              <h3 className="mt-1 font-display text-2xl font-bold text-navy">
                Related {d.category}
              </h3>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {related.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/integrations/${rel.slug}`}
                  className="flex items-center gap-3 rounded-2xl border border-navy-100 bg-white px-5 py-3.5 shadow-xs transition-all hover:-translate-y-0.5 hover:border-kaaty-300 hover:shadow-soft"
                >
                  <span
                    className="grid h-9 w-9 place-items-center rounded-xl text-white"
                    style={{ backgroundColor: rel.dot }}
                  >
                    <Icon name={rel.icon} size={18} />
                  </span>
                  <div>
                    <div className="text-[14px] font-bold text-navy">{rel.name}</div>
                    <div className="text-[12px] text-navy-500">{rel.tagline}</div>
                  </div>
                </a>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* ── 7. Bottom CTA Banner ── */}
      <section className="py-20 sm:py-24 text-center">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-navy-950 p-8 text-center text-white shadow-glow sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute inset-0 dotgrid opacity-30" />
            <div
              className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: d.dot }}
            />
            <div className="pointer-events-none absolute -bottom-24 right-0 h-72 w-72 rounded-full bg-kaaty-600/20 blur-3xl" />

            <div className="relative mx-auto max-w-2xl">
              <Eyebrow className="mx-auto bg-white/10 text-white ring-white/20">
                GET CONNECTED
              </Eyebrow>
              <h2 className="mt-5 font-display text-[clamp(1.9rem,3.8vw,3rem)] font-extrabold leading-[1.12] tracking-tight text-white">
                Ready to connect {d.name} <span className="gradient-text">with Kaaty?</span>
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-navy-300">
                Talk to our specialists to enable automated workflows for your food business today.
                Zero downtime onboarding with full hardware and ledger support.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button as="a" href={demoUrl} size="lg" icon="arrow-right">
                  Book a Free Demo
                </Button>
                <Button
                  as="a"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                  variant="whatsapp"
                  icon="whatsapp"
                >
                  WhatsApp Specialist
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}

export default EnterpriseIntegrationPage

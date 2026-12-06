import Link from 'next/link'
import { ArrowRight, Building2, CheckCircle2, FileText, Globe2, Scale, ShieldCheck } from 'lucide-react'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { InvestorRelationsInteractive } from '@/components/InvestorRelationsInteractive'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Investor Relations & Opportunities | Utedeco Global',
  description:
    'Explore verified Nigerian real estate investments, joint ventures, due diligence workflows, and investor consultations with Utedeco Global in Abuja.',
  path: '/investments',
  keywords: [
    'Nigeria real estate investment opportunities',
    'Abuja property investment advisory',
    'diaspora property investment Nigeria',
    'joint venture development Abuja',
    'Utedeco Global investor relations',
  ],
})

const INVESTMENT_STRUCTURES = [
  {
    number: '01',
    title: 'Direct Asset Acquisition',
    audience: 'Private Buyers & Diaspora Investors',
    description:
      'Acquisition of verified residential units, serviced estate plots, or commercial facilities supported by physical inspections and independent legal title searches.',
    safeguards: [
      'Pre-acquisition title document disclosure',
      'Registered survey and site boundary verification',
      'Direct handover coordination from Abuja',
    ],
  },
  {
    number: '02',
    title: 'Joint-Venture Development',
    audience: 'Landowners & Capital Partners',
    description:
      'Co-development mandates pairing verified land assets with structured engineering, development governance, and clear commercial sharing agreements.',
    safeguards: [
      'Preliminary feasibility and cost benchmarking',
      'Stage-gated construction supervision',
      'Defined written governance terms prior to mobilization',
    ],
  },
  {
    number: '03',
    title: 'Build-to-Hold & Rental Stewardship',
    audience: 'Long-Term Income & Asset Preservers',
    description:
      'Acquisition or construction of residential and mixed-use buildings paired with ongoing tenant administration and preventive facility maintenance.',
    safeguards: [
      'Periodic property condition inspection reports',
      'Preventive maintenance scheduling',
      'Transparent owner operational updates',
    ],
  },
  {
    number: '04',
    title: 'Corporate & Cooperative Schemes',
    audience: 'Cooperatives & Institutional Organizations',
    description:
      'Structured group land allocation, staff housing procurement, and bespoke commercial workspace development for organizations and cooperative societies.',
    safeguards: [
      'Bulk allocation and master-plan coordination',
      'Milestone-aligned infrastructure delivery',
      'Designated institutional liaison desk',
    ],
  },
]

const DUE_DILIGENCE_STEPS = [
  {
    step: '01. Mandate Scoping',
    detail:
      'Align on target asset class, Abuja or regional corridor focus, holding horizon, currency considerations, and preferred participation model.',
  },
  {
    step: '02. Title & Technical Screening',
    detail:
      'Facilitate access to title deeds, survey plans, and planning context so your independent legal counsel can complete statutory searches before commitment.',
  },
  {
    step: '03. Feasibility & Risk Assessment',
    detail:
      'Review realistic construction budgets, infrastructure dependencies, market absorption assumptions, and timeline contingencies openly.',
  },
  {
    step: '04. Execution & Progress Reporting',
    detail:
      'Structured site updates, photographic/video documentation, and stage sign-offs keep local, diaspora, and international stakeholders informed.',
  },
  {
    step: '05. Handover or Stewardship',
    detail:
      'Coordinate formal possession, commissioning documentation, or transition into Utedeco Global ongoing property management.',
  },
]

export default function InvestmentsPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Investor Relations & Opportunities | Utedeco Global',
          description:
            'Investment structures, due diligence processes, corporate briefs, and consultation scheduling for local and international investors.',
          path: '/investments',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Investor Relations', path: '/investments' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-primary">
                Investor Relations · Utedeco Global
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                Structured Real Estate &amp; Development Opportunities in Nigeria
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Investment opportunities supported by research, transparency and professional risk assessment—built for domestic, diaspora, cooperative, and international capital partners.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#investor-enquiry"
                  className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Request Brief or Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/projects"
                  className="min-h-[46px] inline-flex items-center px-5 py-3 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                >
                  Inspect Project Portfolio
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/editorial/investors-hero-desktop.webp"
                mobileSrc="/images/editorial/investors-hero-mobile.webp"
                alt="Nigerian real estate investment executive reviewing mandate documents beside stone architectural samples, a thriving green plant, and ascending brushed-gold coin stacks"
                priority
                containerClassName="aspect-[16/10] md:aspect-[16/9] rounded-lg"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* Compound Value & Sustainable Asset Growth Visuals (5 Growth Narratives) */}
        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-primary">Asset Growth &amp; Stewardship</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Structured Real Estate Value Built Over Time
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Sustainable property wealth follows steady accumulation, sound land verification, and patient stewardship—turning disciplined asset allocation into resilient long-term equity.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <article className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
                <ArchitecturalImage
                  src="/images/editorial/investment-coins-growth-desktop.webp"
                  mobileSrc="/images/editorial/investment-coins-growth-mobile.webp"
                  alt="Ascending staircase progression of brushed-gold coins with young green plant shoots growing progressively taller beside each column on warm stone"
                  containerClassName="aspect-[16/9]"
                />
                <div className="p-6 md:p-7 space-y-2.5 flex-1">
                  <p className="text-xs font-medium text-primary">01 · Phased Value Accumulation</p>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Disciplined Capital Positioning &amp; Tangible Appreciation
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Whether entering through serviced estate plots, direct residential acquisitions, or joint-venture construction stages, structured asset selection aligns capital entry with progressive site development milestones.
                  </p>
                </div>
              </article>

              <article className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
                <ArchitecturalImage
                  src="/images/editorial/investment-plant-growth-desktop.webp"
                  mobileSrc="/images/editorial/investment-plant-growth-mobile.webp"
                  alt="Three progressive growth stages of green plants from a tender sprout to a thriving leafy plant in charcoal and brushed-gold planters on sunlit stone"
                  containerClassName="aspect-[16/9]"
                />
                <div className="p-6 md:p-7 space-y-2.5 flex-1">
                  <p className="text-xs font-medium text-primary">02 · Sustainable Multi-Year Stewardship</p>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Nurturing Assets From Acquisition to Mature Yields
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Like living investments cultivated in fertile ground, well-titled real estate matures through careful planning, infrastructure delivery, and preventive property management rather than short-term speculation.
                  </p>
                </div>
              </article>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <article className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
                <ArchitecturalImage
                  src="/images/editorial/investment-growth-bars-desktop.webp"
                  mobileSrc="/images/editorial/investment-growth-bars-mobile.webp"
                  alt="Ascending brushed-gold and solid architectural glass growth columns rising beside a thriving green plant on honed limestone"
                  containerClassName="aspect-[16/9]"
                />
                <div className="p-6 space-y-2 flex-1">
                  <p className="text-xs font-medium text-primary">03 · Cumulative Equity Trajectory</p>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Milestone-Driven Development Value
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Each civil stage—survey clearance, perimeter grading, utilities, and completion—compounds underlying land utility over successive project phases.
                  </p>
                </div>
              </article>

              <article className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
                <ArchitecturalImage
                  src="/images/editorial/investment-horizon-compass-desktop.webp"
                  mobileSrc="/images/editorial/investment-horizon-compass-mobile.webp"
                  alt="Brushed-gold architectural compass, neatly stacked gold coins, ivory linen folio, and green sapling on sunlit travertine"
                  containerClassName="aspect-[16/9]"
                />
                <div className="p-6 space-y-2 flex-1">
                  <p className="text-xs font-medium text-primary">04 · Precision Mandate Planning</p>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Measured Risk Calibration &amp; Preservation
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Independent title screening, realistic cost planning, and currency-conscious horizon structuring anchor capital safety first.
                  </p>
                </div>
              </article>

              <article className="bg-card border border-border rounded-lg overflow-hidden flex flex-col">
                <ArchitecturalImage
                  src="/images/editorial/vision-community-impact-desktop.webp"
                  mobileSrc="/images/editorial/vision-community-impact-mobile.webp"
                  alt="Modern Nigerian residential community with paved roads, shaded walkways, and lush neighborhood landscaping"
                  containerClassName="aspect-[16/9]"
                />
                <div className="p-6 space-y-2 flex-1">
                  <p className="text-xs font-medium text-primary">05 · Urban Corridor Growth</p>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Community Infrastructure &amp; Demand
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Growing residential districts with reliable access roads and neighbourhood planning reinforce durable occupancy and resale appeal.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-card/50 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-primary">Participation Frameworks</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                How Local &amp; International Investors Work With Us
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {INVESTMENT_STRUCTURES.map((track) => (
                <article
                  key={track.number}
                  className="bg-card border border-border rounded-lg p-7 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-mono tabular-nums font-medium text-primary">
                        {track.number}
                      </span>
                      <span>{track.audience}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      {track.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {track.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-border text-sm text-foreground">
                    {track.safeguards.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-medium text-primary">Due Diligence &amp; Risk Protocol</p>
                <h2 className="font-display text-3xl font-bold text-foreground tracking-tight">
                  Five-Stage Governance From Screening to Handover
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  Cross-border and institutional investors require predictable verification steps before capital deployment. Every mandate follows structured legal, technical, and operational checks.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DUE_DILIGENCE_STEPS.map((item) => (
                  <div
                    key={item.step}
                    className="bg-background border border-border rounded-lg p-5 space-y-2"
                  >
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {item.step}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {[
                {
                  icon: ShieldCheck,
                  title: 'No Guaranteed Return Claims',
                  body: 'Real estate carries market, construction, and liquidity risks. We present project fundamentals, cost structures, and assumptions candidly rather than quoting speculative promises.',
                },
                {
                  icon: Scale,
                  title: 'Independent Legal Verification',
                  body: 'All buyers and co-developers are encouraged to appoint independent Nigerian legal counsel to confirm statutory registry searches prior to signing binding instruments.',
                },
                {
                  icon: Globe2,
                  title: 'International & Diaspora Access',
                  body: 'Remote video briefings, clear Nigerian/international timezone scheduling, and regular physical progress documentation support investors operating abroad.',
                },
              ].map((pillar) => {
                const Icon = pillar.icon
                return (
                  <div key={pillar.title} className="bg-background border border-border rounded-lg p-6 space-y-3">
                    <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{pillar.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pillar.body}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-primary">Corporate Documents &amp; Briefs</p>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Request Official Investment Briefs &amp; Corporate Credentials
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Select a corporate briefing document below to pre-fill your request, or submit custom mandate details directly to our advisory desk.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pb-4">
              {[
                {
                  icon: Building2,
                  title: 'Utedeco Global Corporate Profile',
                  status: 'Available on institutional request',
                },
                {
                  icon: FileText,
                  title: 'Investment & Due Diligence Brief',
                  status: 'Tailored by investment track',
                },
                {
                  icon: ShieldCheck,
                  title: 'Joint-Venture & Cooperative Framework',
                  status: 'Issued for partner evaluation',
                },
              ].map((doc) => {
                const Icon = doc.icon
                return (
                  <div key={doc.title} className="bg-card border border-border rounded-lg p-5 flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-primary shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-display text-base font-semibold text-foreground">{doc.title}</p>
                      <p className="text-xs text-muted-foreground">{doc.status}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <InvestorRelationsInteractive />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

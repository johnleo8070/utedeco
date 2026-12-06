import Link from 'next/link'
import {
  ArrowRight,
  Building,
  Building2,
  CheckCircle2,
  Globe2,
  Handshake,
  Landmark,
  Layers,
  Users,
} from 'lucide-react'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { PartnershipForm } from '@/components/PartnershipForm'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Strategic Partnerships & Joint Ventures | Utedeco Global',
  description:
    'Partner with Utedeco Global—welcoming investors, investment groups, landowners, financial institutions, construction firms, and global partners.',
  path: '/partnerships',
})

const PARTNER_TRACKS = [
  {
    icon: Landmark,
    title: 'Private & Institutional Investors',
    description:
      'Unlock sustainable development opportunities backed by feasibility assessment, due diligence, and clear governance.',
  },
  {
    icon: Users,
    title: 'Real Estate Investment Groups & Cooperatives',
    description:
      'Structure coordinated estate acquisitions, residential housing programmes, and portfolio investments.',
  },
  {
    icon: Building,
    title: 'Landowners & Property Developers',
    description:
      'Collaborate through transparent joint ventures that align verified land assets with capital and technical execution.',
  },
  {
    icon: Building2,
    title: 'Financial Institutions',
    description:
      'Partner on structured real estate development financing, project asset backing, and institutional advisory.',
  },
  {
    icon: Layers,
    title: 'Construction & Infrastructure Companies',
    description:
      'Execute residential estates, commercial builds, and civil infrastructure alongside accountable project oversight.',
  },
  {
    icon: Globe2,
    title: 'International Development Partners',
    description:
      'Bridge cross-border capital, technical capabilities, and Nigerian real estate and infrastructure growth.',
  },
  {
    icon: Handshake,
    title: 'Government & Private-Sector Institutions',
    description:
      'Deliver housing, commercial workspaces, and community infrastructure under transparent commercial arrangements.',
  },
]

const PARTNERSHIP_WORKFLOW_VISUALS = [
  {
    step: '01',
    title: 'Landowner & Joint-Venture Alignment',
    detail:
      'Landowners and Utedeco coordinators conduct an initial on-site walk to confirm location access, holding structure, and shared development objectives.',
    src: '/assets/aistudio/IMG-20261129-WA0002_1a6dedb2.jpg',
    alt: 'Landowners and Utedeco Global project engineers standing on verified terrain during site alignment walk',
    objectTop: true,
  },
  {
    step: '02',
    title: 'Independent Survey & Title Verification',
    detail:
      'Survey coordinates, boundary beacons, and statutory registry searches are verified with qualified legal and land-survey professionals prior to commitment.',
    src: '/assets/aistudio/IMG-20261129-WA0006_0b39c4f9.jpg',
    alt: 'Technical survey crew taking perimeter measurements on site prior to joint-venture commitment',
    objectTop: true,
  },
  {
    step: '03',
    title: 'Commercial & Institutional Structuring',
    detail:
      'Capital partners, financial institutions, and project sponsors align equity split, risk governance, and development phasing around clear written terms.',
    src: '/images/editorial/investors-hero-desktop.webp',
    mobileSrc: '/images/editorial/investors-hero-mobile.webp',
    alt: 'Investment executive reviewing commercial terms and architectural material samples for a joint mandate',
    objectTop: true,
  },
  {
    step: '04',
    title: 'Site Clearing & Civil Road Mobilization',
    detail:
      'Approved layouts transition into earthmoving, access road grading, drainage excavation, and perimeter demarcation under engineering supervision.',
    src: '/assets/aistudio/IMG-20261129-WA0004_94343717.jpg',
    alt: 'Heavy grading machinery preparing internal estate roads and drainage corridors on site',
    objectTop: true,
  },
  {
    step: '05',
    title: 'Stage-Gated Construction Supervision',
    detail:
      'Structural engineers and construction partners execute reinforced foundations, framing, and masonry with milestone reporting for every stakeholder.',
    src: '/assets/aistudio/IMG-20261129-WA0037_c629dcb4.jpg',
    alt: 'Project team inspecting structural masonry and active building works on site',
    objectTop: true,
  },
  {
    step: '06',
    title: 'Multi-Unit Residential & Commercial Delivery',
    detail:
      'Projects progress into finished estate residences and commercial structures built alongside strategic partners such as Jiba Construction Limited.',
    src: '/assets/aistudio/IMG-20261129-WA0019_d843b886.jpg',
    alt: 'Multi-unit residential estate development progressing toward finishing and commissioning',
  },
  {
    step: '07',
    title: 'Formal Allocation & Documentation Handover',
    detail:
      'Completed plots and units culminate in transparent allocation documentation handover and optional ongoing property management stewardship.',
    src: '/assets/aistudio/IMG-20261129-WA0035_e4397d45.jpg',
    alt: 'Formal signed property documentation handover between stakeholders on site',
    objectTop: true,
  },
]

export default function PartnershipsPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Partnerships | Utedeco Global',
          description:
            'Apply for joint ventures, institutional investments, construction collaborations, and strategic real estate partnerships.',
          path: '/partnerships',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Partnerships', path: '/partnerships' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-primary">
                Investment &amp; Partnership Opportunities · Utedeco Global
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                Partner With Utedeco Global
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Utedeco Global recognises the importance of strategic capital and partnerships in unlocking sustainable development opportunities. Our partnership philosophy is founded on transparency, mutual value creation, clearly defined responsibilities and commercially viable arrangements.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#partnership-application"
                  className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Submit Partnership Proposal
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/investments"
                  className="min-h-[46px] inline-flex items-center px-5 py-3 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                >
                  Investor Relations Desk
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/editorial/partnership-jv-boardroom-desktop.webp"
                mobileSrc="/images/editorial/partnership-jv-boardroom-mobile.webp"
                alt="Nigerian landowners, institutional investors, and civil engineers reviewing architectural master plans together in an Abuja boardroom"
                priority
                containerClassName="aspect-[16/9] rounded-lg"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-medium text-primary">How Partnerships Work · 7-Stage Framework</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                From Land Alignment to Completed Asset Delivery
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Every joint venture, cooperative allocation, and institutional collaboration follows seven documented operational stages.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PARTNERSHIP_WORKFLOW_VISUALS.map((stage, index) => (
                <article
                  key={stage.step}
                  className={`bg-card border border-border rounded-lg overflow-hidden flex flex-col ${
                    index === 6 ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : ''
                  }`}
                >
                  <div className={index === 6 ? 'lg:col-span-5' : ''}>
                    <ArchitecturalImage
                      src={stage.src}
                      mobileSrc={stage.mobileSrc}
                      alt={stage.alt}
                      containerClassName={index === 6 ? 'h-full min-h-[240px] aspect-[16/9]' : 'aspect-[16/10]'}
                      className={stage.objectTop ? 'object-cover object-top' : 'object-cover'}
                    />
                  </div>
                  <div className={`p-6 space-y-2.5 flex flex-col justify-center ${index === 6 ? 'lg:col-span-7 md:p-8' : 'flex-1'}`}>
                    <p className="font-mono text-xs font-semibold text-primary tabular-nums">
                      Stage {stage.step}
                    </p>
                    <h3 className="font-display text-lg md:text-xl font-semibold text-foreground">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{stage.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-card/50 border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-primary">Who We Engage With</p>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Strategic Collaboration Tracks
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PARTNER_TRACKS.map((track) => {
                const Icon = track.icon
                return (
                  <div key={track.title} className="bg-card border border-border rounded-lg p-6 space-y-3">
                    <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-primary">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{track.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{track.description}</p>
                  </div>
                )
              })}
            </div>

            <div className="bg-card border border-border rounded-lg p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              {[
                'Initial screening of track record, land documents, or institutional mandates',
                'Clearly defined responsibilities and commercially viable governance terms',
                'Submission of an application initiates due diligence and does not automatically bind a contract',
              ].map((note) => (
                <div key={note} className="flex items-start gap-2.5 text-muted-foreground">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="partnership-application" className="py-16 md:py-22 bg-card">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-medium text-primary">Application</p>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Submit a Partnership Proposal
              </h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Provide your contact details, partnership category, and proposal summary. Supporting PDF profiles or documents can also be attached below.
              </p>
            </div>
            <PartnershipForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

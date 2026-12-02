import Link from 'next/link'
import {
  ArrowRight,
  Building,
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
  title: 'Strategic Partnerships & Joint Ventures | UTEDECO Global',
  description:
    'Partner with UTEDECO Global Limited as a landowner, private or institutional investor, cooperative society, construction firm, real estate broker, or international business partner.',
  path: '/partnerships',
})

const PARTNER_TRACKS = [
  {
    icon: Building,
    title: 'Landowners Seeking Joint Ventures',
    description:
      'Collaborate on structured residential or mixed-use developments on verified urban and suburban plots with clear title documentation.',
  },
  {
    icon: Landmark,
    title: 'Private & Institutional Investors',
    description:
      'Participate in structured project development and asset-backed real estate mandates supported by due diligence and stage reporting.',
  },
  {
    icon: Users,
    title: 'Cooperative Societies',
    description:
      'Structure member housing programmes, bulk serviced-plot allocations, and coordinated estate infrastructure delivery.',
  },
  {
    icon: Globe2,
    title: 'International Business Partners',
    description:
      'Co-deliver technical systems, cross-border capital mandates, diaspora housing initiatives, and specialized supply partnerships.',
  },
  {
    icon: Layers,
    title: 'Construction & Engineering Firms',
    description:
      'Engage on civil works, structural execution, architectural finishing, and verified procurement packages.',
  },
  {
    icon: Handshake,
    title: 'Real Estate Agents & Brokers',
    description:
      'Co-broker qualified buyers, corporate acquisitions, and institutional property mandates with transparent commercial terms.',
  },
]

export default function PartnershipsPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Partnerships | UTEDECO Properties',
          description: 'Apply for real estate, construction, joint venture, and brokerage partnerships.',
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
              <p className="text-xs font-medium text-primary">Strategic Collaborations</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                Partner With UTEDECO Properties
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                We collaborate with landowners, real estate brokers, developers, engineering teams, suppliers, and corporate institutions committed to transparent execution.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href="#partnership-application"
                  className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Apply for Partnership
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  href="/affiliate"
                  className="min-h-[46px] inline-flex items-center px-5 py-3 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                >
                  Affiliate Referral Program
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/assets/aistudio/IMG-20261129-WA0053_749d6ee1.jpg"
                alt="Property allocation agreement handover on residential development plot"
                priority
                containerClassName="aspect-[16/10] rounded-lg"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>

        <section className="py-16 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-primary">Collaboration Tracks</p>
              <h2 className="font-display text-3xl font-bold text-foreground">
                Who We Partner With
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
                'Initial screening of track record, land documents, or trade credentials',
                'Clear written scope and commercial terms prior to project mobilization',
                'Submission of an application does not automatically establish a formal partnership',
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
                Apply for Partnership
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

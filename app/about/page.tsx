import Link from 'next/link'
import { ArrowRight, CheckCircle2, Clock, Users } from 'lucide-react'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'About UTEDECO Properties | Real Estate & Development Company in Abuja',
  description:
    'Learn about UTEDECO Properties, our mission, vision, core values, and structured approach to real estate, property development, construction, and consultancy in Nigeria.',
  path: '/about',
})

const CORE_VALUES = [
  {
    title: 'Integrity',
    description: 'Transparent client communication, accurate representations, and accountable business dealings.',
  },
  {
    title: 'Professionalism',
    description: 'Disciplined project oversight, responsive advisory, and respect for technical and legal standards.',
  },
  {
    title: 'Quality & Durability',
    description: 'Attention to structural longevity, material specifications, and practical everyday usability.',
  },
  {
    title: 'Client Stewardship',
    description: 'Aligning real estate acquisitions, construction scopes, and asset management with clear client objectives.',
  },
  {
    title: 'Thoughtful Innovation',
    description: 'Adopting reliable modern planning, verification, and building management practices.',
  },
]

const FIELD_OPERATIONS_PHOTOS = [
  {
    src: '/assets/aistudio/IMG-20261129-WA0004_94343717.jpg',
    alt: 'Site engineering inspection during access road grading and earthworks',
  },
  {
    src: '/assets/aistudio/IMG-20261129-WA0006_0b39c4f9.jpg',
    alt: 'Land surveying measurement with technical personnel on site',
  },
  {
    src: '/assets/aistudio/IMG-20261129-WA0037_c629dcb4.jpg',
    alt: 'Active estate construction review with project stakeholders',
  },
  {
    src: '/assets/aistudio/IMG-20261129-WA0053_749d6ee1.jpg',
    alt: 'Plot documentation handover on developed residential estate site',
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'About UTEDECO Properties',
          description: 'Mission, vision, core values, and corporate approach of UTEDECO Properties.',
          path: '/about',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'About Us', path: '/about' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        <section className="bg-card border-b border-border py-14 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-primary">About UTEDECO Properties</p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                Real Estate &amp; Development Guided by Integrity and Practical Execution
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Headquartered in Lugbe, Abuja, UTEDECO Properties is a Nigerian real estate, property development, construction, and consultancy company dedicated to creating durable spaces and dependable property transactions.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/assets/aistudio/IMG-20261129-WA0050_ec6d34e2.jpg"
                alt="Property consultation over estate master plan scale model"
                priority
                containerClassName="aspect-[16/10] rounded-lg"
                className="object-cover object-top"
              />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-lg p-8 space-y-3">
              <p className="text-xs font-medium text-primary">Our Mission</p>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Deliver Trustworthy Property &amp; Development Solutions
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                To serve homebuyers, investors, landowners, and corporate organizations with verified property transactions, well-executed construction works, and transparent advisory that stand up to independent scrutiny.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-8 space-y-3">
              <p className="text-xs font-medium text-primary">Our Vision</p>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                Enduring Communities Built on Sound Standards
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                To be recognized as a dependable Nigerian property development and advisory company known for architectural restraint, disciplined project governance, and long-term value creation.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-primary">Field Operations</p>
              <h2 className="font-display text-3xl font-bold text-foreground">
                On-Site Inspections, Surveying &amp; Execution
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {FIELD_OPERATIONS_PHOTOS.map((photo) => (
                <ArchitecturalImage
                  key={photo.src}
                  src={photo.src}
                  alt={photo.alt}
                  containerClassName="aspect-[4/3] rounded-lg"
                  className="object-cover object-top"
                />
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-primary">Core Values</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Principles Behind Every Mandate
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
              {CORE_VALUES.map((value) => (
                <div key={value.title} className="bg-card border border-border rounded-lg p-5 space-y-2.5">
                  <CheckCircle2 className="w-5 h-5 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-foreground">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium text-primary">Business Philosophy &amp; Approach</p>
              <h2 className="font-display text-3xl font-bold text-foreground tracking-tight">
                How We Structure Property &amp; Construction Work
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Real estate decisions carry significant financial weight. Rather than rushing clients into unverified commitments, our approach emphasizes upfront requirement scoping, clear documentation review, realistic project timelines, and post-handover accountability.
              </p>
            </div>
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-background border border-border rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-primary">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Leadership &amp; Team Profiles
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Verified leadership biographies and key personnel profiles are currently being compiled for publication by UTEDECO management.
                </p>
              </div>
              <div className="bg-background border border-border rounded-lg p-6 space-y-3">
                <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-primary">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Verified Company Milestones
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Official corporate milestones and verified project delivery figures will be added once finalized by company leadership.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <h2 className="font-display text-3xl font-bold text-foreground">
              Discuss Your Real Estate or Development Goals
            </h2>
            <p className="text-base text-muted-foreground">
              Connect with our Abuja office to review property requirements, development collaborations, or consultancy support.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/contact"
                className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
              >
                Contact Our Team
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="min-h-[46px] inline-flex items-center px-6 py-3 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-primary transition-colors"
              >
                View All Services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

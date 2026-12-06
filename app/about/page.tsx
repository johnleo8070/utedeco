import Link from 'next/link'
import { ArrowRight, CheckCircle2, FileCheck2, FileText, Globe2, ShieldCheck, UserCheck } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'About Utedeco Global | Leadership, Governance & Corporate Profile',
  description:
    'Utedeco Global (UTEDECO GLOBAL LIMITED): Nigerian real estate development, investment, and business solutions led by CEO Anthony A. Uwukhor in Abuja, Nigeria.',
  path: '/about',
})

const CORE_VALUES = [
  {
    title: 'Integrity',
    description: 'Conducting business with transparency, honesty and accountability.',
  },
  {
    title: 'Excellence',
    description: 'Pursuing high standards in planning, execution and service delivery.',
  },
  {
    title: 'Innovation',
    description: 'Embracing creative approaches to development and investment.',
  },
  {
    title: 'Partnership',
    description:
      'Building mutually beneficial relationships with investors, institutions, landowners and other stakeholders.',
  },
  {
    title: 'Sustainability',
    description: 'Promoting developments that contribute to long-term economic and community growth.',
  },
  {
    title: 'Accountability',
    description: 'Taking responsibility for our commitments, decisions and business outcomes.',
  },
]

const DEVELOPMENT_APPROACH = [
  {
    step: '01',
    title: 'Opportunity identification and feasibility assessment',
  },
  {
    step: '02',
    title: 'Land and property due diligence',
  },
  {
    step: '03',
    title: 'Investment and development structuring',
  },
  {
    step: '04',
    title: 'Strategic partnership and capital mobilisation',
  },
  {
    step: '05',
    title: 'Project planning and execution',
  },
  {
    step: '06',
    title: 'Asset management and value optimisation',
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

const CORPORATE_DOCUMENTS = [
  {
    icon: FileText,
    title: 'Corporate Profile (2026)',
    status: 'Available for corporate & investor presentation',
    detail:
      'Overview of Utedeco Global (UTEDECO GLOBAL LIMITED), business areas, development approach, governance standards, and strategic outlook.',
  },
  {
    icon: FileCheck2,
    title: 'Signature Gardens Dossier',
    status: 'Issued upon formal enquiry',
    detail:
      'Project briefing, development milestones, and verified project documentation for Signature Gardens, Kuje, Abuja.',
  },
  {
    icon: ShieldCheck,
    title: 'Corporate Governance & Registrations',
    status: 'Shared during institutional due diligence',
    detail:
      'Statutory registrations, compliance documentation, and partner onboarding disclosures aligned with regulatory requirements.',
  },
  {
    icon: Globe2,
    title: 'Investment & Joint-Venture Briefs',
    status: 'Tailored by partnership structure',
    detail:
      'Structured engagement notes for landowners, investors, cooperatives, financial institutions, and international partners.',
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'About Utedeco Global',
          description:
            'Corporate Profile, Vision, Mission, Core Values, Leadership, and Governance of Utedeco Global (UTEDECO GLOBAL LIMITED) in Abuja, Nigeria.',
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
              <p className="text-xs font-medium text-primary">
                Corporate Profile · Utedeco Global
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                {SITE_CONFIG.tagline}
              </h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Utedeco Global (registered as UTEDECO GLOBAL LIMITED) is a Nigerian real estate development, investment and business solutions company committed to creating sustainable value through strategic property development, investment opportunities and collaborative partnerships.
              </p>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                The company is driven by the belief that real estate is more than the acquisition and sale of land and buildings. It is a powerful instrument for wealth creation, economic development, infrastructure growth and community transformation.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/editorial/about-hero-desktop.webp"
                mobileSrc="/images/editorial/about-hero-mobile.webp"
                alt="Utedeco Global directors and development advisors reviewing site master plans around a sunlit Abuja boardroom table"
                priority
                containerClassName="aspect-[16/9] rounded-lg"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="bg-card border border-border rounded-lg p-7 md:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-2">
                <p className="text-xs font-medium text-primary">Strategic Positioning</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                  Market Intelligence, Structuring &amp; Collaborative Delivery
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                <p>
                  Through a combination of market intelligence, strategic planning, investment structuring and development partnerships, Utedeco seeks to identify opportunities, mobilise resources and deliver projects that create lasting economic and social value.
                </p>
                <p>
                  Our ambition is to establish Utedeco as a respected Nigerian company with the capacity to participate in significant development opportunities while building strategic relationships across local and international markets.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card border border-border rounded-lg p-8 space-y-3">
                <p className="text-xs font-medium text-primary">Our Vision</p>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Global Respect Through Responsible Value Creation
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  To become a respected global investment and development company recognised for responsible leadership, sustainable developments, strategic partnerships and enduring value creation.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-8 space-y-3">
                <p className="text-xs font-medium text-primary">Our Mission</p>
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  Viable Investment &amp; Development Delivery
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  To identify, develop and deliver viable investment and development opportunities through innovation, professional excellence, strategic collaboration and responsible business practices.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-primary">Our Core Values</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Six Principles Guiding Every Mandate
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CORE_VALUES.map((value) => (
                <div key={value.title} className="bg-background border border-border rounded-lg p-6 space-y-2.5">
                  <CheckCircle2 className="w-5 h-5 text-primary" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-foreground">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-medium text-primary">Our Development Approach</p>
                <h2 className="font-display text-3xl font-bold text-foreground tracking-tight">
                  Disciplined Execution From Feasibility to Asset Optimisation
                </h2>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                  We recognise that sustainable development requires careful planning, responsible capital deployment, professional execution and effective stakeholder engagement.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DEVELOPMENT_APPROACH.map((item) => (
                  <div
                    key={item.step}
                    className="bg-card border border-border rounded-lg p-5 flex items-start gap-3.5"
                  >
                    <span className="font-mono text-sm font-semibold text-primary tabular-nums shrink-0 mt-0.5">
                      {item.step}
                    </span>
                    <p className="font-display text-base font-medium text-foreground">{item.title}</p>
                  </div>
                ))}
              </div>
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

        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 bg-card border border-border rounded-lg p-7 md:p-8 space-y-5">
                <div className="w-11 h-11 rounded-md bg-muted flex items-center justify-center text-primary">
                  <UserCheck className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-medium text-primary">Leadership</p>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                    {SITE_CONFIG.leadership.ceoName}
                  </h2>
                  <p className="text-sm font-medium text-muted-foreground">
                    {SITE_CONFIG.leadership.ceoTitle} · {SITE_CONFIG.leadership.organization}
                  </p>
                </div>
                <div className="space-y-3 pt-3 border-t border-border text-sm text-muted-foreground leading-relaxed">
                  <p>
                    The company&apos;s leadership philosophy is founded on responsibility, accountability, entrepreneurship and service.
                  </p>
                  <p>
                    We believe that effective leadership is measured not merely by business achievements but by the value created for people, partners and communities.
                  </p>
                  <p>
                    Our leadership ambition is to build an institution capable of delivering sustainable business growth while contributing meaningfully to national development.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="bg-card border border-border rounded-lg p-7 md:p-8 space-y-4">
                  <p className="text-xs font-medium text-primary">Corporate Credentials &amp; Governance</p>
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Sound Governance, Due Diligence &amp; Regulatory Alignment
                  </h2>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    We recognise that credibility and long-term business success depend on sound governance, responsible management and accountability. UTEDECO is committed to strengthening its corporate processes, maintaining transparent stakeholder relationships, conducting appropriate due diligence and ensuring that its business activities align with applicable regulatory requirements.
                  </p>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-border text-sm">
                    <div>
                      <dt className="text-xs text-muted-foreground">Registered Corporate Entity</dt>
                      <dd className="font-medium text-foreground mt-0.5">UTEDECO GLOBAL LIMITED</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Operating Business Name</dt>
                      <dd className="font-medium text-foreground mt-0.5">UTEDECO Properties</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Head Office</dt>
                      <dd className="font-medium text-foreground mt-0.5">
                        Lugbe, Abuja, FCT, Nigeria
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground">Corporate Registration (CAC)</dt>
                      <dd className="font-medium text-foreground mt-0.5">
                        Available during institutional due diligence
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {CORPORATE_DOCUMENTS.map((doc) => {
                    const Icon = doc.icon
                    return (
                      <div key={doc.title} className="bg-card border border-border rounded-lg p-5 space-y-2.5">
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                          <h3 className="font-display text-base font-semibold text-foreground">
                            {doc.title}
                          </h3>
                        </div>
                        <p className="text-xs text-muted-foreground">{doc.status}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{doc.detail}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/editorial/vision-community-impact-desktop.webp"
                mobileSrc="/images/editorial/vision-community-impact-mobile.webp"
                alt="Thoughtfully planned Nigerian residential estate vision featuring paved roads, family homes, parks, and walkable green spaces"
                containerClassName="aspect-[16/9] rounded-lg"
              />
            </div>
            <div className="lg:col-span-6 space-y-4">
              <p className="text-xs font-medium text-primary">Community Impact &amp; Ecosystem</p>
              <h2 className="font-display text-3xl font-bold text-foreground tracking-tight">
                Transforming Living Standards and Creating Shared Opportunity
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                From well-planned neighbourhoods with orderly roads and green public spaces to our expanding Utedeco Business Network, every initiative is oriented toward durable economic participation and community transformation across Nigeria.
              </p>
              <div className="pt-1">
                <Link
                  href="/networking"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  Discover the Utedeco Business Network
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-primary text-primary-foreground">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
            <p className="text-xs font-medium text-secondary">Our Commitment</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              We Are Not Simply Building Properties. We Are Building Assets, Partnerships and Opportunities for Generations to Come.
            </h2>
            <p className="text-sm md:text-base text-primary-foreground/85 leading-relaxed max-w-2xl mx-auto">
              At Utedeco Global, we believe that every development opportunity represents a chance to create value, build relationships and transform communities—pursued with professionalism, integrity and a long-term perspective.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                href="/investments"
                className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-md bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 transition-colors"
              >
                Investor Relations
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/partnerships"
                className="min-h-[46px] inline-flex items-center px-6 py-3 rounded-md border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                Explore Partnerships
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

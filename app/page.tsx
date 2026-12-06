import Link from 'next/link'
import { ArrowRight, Building2, CheckCircle2, Handshake, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildMetadata, getWebPageSchema } from '@/lib/seo'
import { SERVICES } from '@/lib/data/services'
import { getApprovedProperties } from '@/lib/data/properties'
import { COMPANY_GALLERY, getPublishedProjects } from '@/lib/data/projects'
import { getPublishedArticles } from '@/lib/data/blog'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Utedeco Global | Real Estate, Development & Investment',
  description:
    'Building Assets. Creating Opportunities. Transforming Communities. Explore Abuja real estate development, investment, and strategic partnerships.',
  path: '/',
  keywords: [
    'Utedeco Global',
    'UTEDECO GLOBAL LIMITED',
    'Signature Gardens Kuje Abuja',
    'real estate development Nigeria',
    'property investment Abuja',
    'Jiba Construction Limited partnership',
    'joint venture real estate Nigeria',
  ],
})

export default function HomePage() {
  const properties = getApprovedProperties().slice(0, 3)
  const projects = getPublishedProjects().slice(0, 3)
  const galleryHighlights = COMPANY_GALLERY.slice(0, 3)
  const articles = getPublishedArticles().slice(0, 3)
  const coreServices = SERVICES.slice(0, 6)

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Utedeco Global | Building Assets. Creating Opportunities. Transforming Communities.',
          description: SITE_CONFIG.description,
          path: '/',
        })}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        {/* 1. Hero Section */}
        <section className="border-b border-border bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs md:text-sm font-medium text-primary tracking-wide">
                  Utedeco Global · Abuja, Federal Capital Territory, Nigeria
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-foreground leading-[1.1]">
                  Building Assets. Creating Opportunities. Transforming Communities.
                </h1>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                  A Nigerian real estate development, investment and business solutions company committed to sustainable value creation through strategic property development, investment structuring, and collaborative partnerships.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/investments"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap"
                  >
                    Investor Relations
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/projects"
                    className="min-h-[46px] inline-flex items-center justify-center px-6 py-3 rounded-md border border-border bg-background text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                  >
                    Explore Projects
                  </Link>
                  <Link
                    href="/contact?service=consultation-booking"
                    className="min-h-[46px] inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-primary hover:underline whitespace-nowrap"
                  >
                    Schedule Consultation
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-2.5">
                <ArchitecturalImage
                  src="/images/editorial/hero-utedeco-vision-desktop.webp"
                  mobileSrc="/images/editorial/hero-utedeco-vision-mobile.webp"
                  alt="Architectural vision of contemporary residential and commercial African urban development with landscaped promenades and distant Abuja skyline"
                  priority
                  containerClassName="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-lg"
                />
                <p className="text-xs text-muted-foreground">
                  Architectural vision reflecting Utedeco Global&apos;s international development standard.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Company Philosophy & Vision / Mission */}
        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-medium text-primary">About Utedeco Global</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Wealth Creation, Infrastructure Growth &amp; Community Transformation
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Through a combination of market intelligence, strategic planning, investment structuring and development partnerships, Utedeco Global identifies opportunities, mobilises resources and delivers projects that create lasting economic and social value.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Led by Chief Executive Officer <span className="font-medium text-foreground">{SITE_CONFIG.leadership.ceoName}</span>, our ambition is to establish Utedeco Global as a respected Nigerian company participating in significant development opportunities across local and international markets.
                </p>
                <div className="pt-2 flex flex-wrap gap-6">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Corporate Profile, Leadership &amp; Governance
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/investments"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Investment &amp; Partnership Opportunities
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Six Core Business Areas */}
        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-primary">Our Business Areas</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Six Core Divisions Built Around Value Creation
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                Explore All Six Business Areas
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {coreServices.map((service) => (
                <article
                  key={service.slug}
                  className="bg-background border border-border rounded-lg p-6 flex flex-col justify-between space-y-5 hover:border-primary/50 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-mono tabular-nums font-medium text-primary">
                        {service.number}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-foreground">
                      <Link href={`/services/${service.slug}`} className="hover:text-primary transition-colors">
                        {service.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.summary}
                    </p>
                  </div>

                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                  >
                    Division Details
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Featured Properties Showcase */}
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-primary">Property Discovery</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Verified Residential, Commercial &amp; Land Opportunities
                </h2>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href="/properties"
                  className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-primary transition-colors"
                >
                  View Property Directory
                </Link>
                <Link
                  href="/list-your-property"
                  className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Submit a Property
                </Link>
              </div>
            </div>

            {properties.length === 0 ? (
              <div className="bg-card border border-border rounded-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <ArchitecturalImage
                    src="/assets/aistudio/IMG-20261129-WA0014_ac599d08.jpg"
                    alt="Completed residential residence with paved courtyard and black perimeter gate"
                    containerClassName="aspect-[4/3] rounded-md"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Direct Property Sourcing &amp; Owner Onboarding
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    Utedeco Global avoids publishing unverified listings or placeholder prices. While confirmed listings are prepared for online catalog publication, prospective buyers can submit acquisition criteria and property owners can list assets for direct verification.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      href="/contact?service=property-purchase"
                      className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Request Acquisition Brief
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/list-your-property"
                      className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                    >
                      List Your Property
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {properties.map((item) => (
                  <article
                    key={item.id}
                    className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
                  >
                    <ArchitecturalImage
                      src={item.images[0]?.src}
                      alt={item.images[0]?.alt || propertyFallbackTitle(item.title)}
                      showPlaceholder={!item.images[0]}
                    />
                    <div className="p-6 space-y-3">
                      <p className="text-xs text-muted-foreground">
                        {item.propertyType} · {item.transactionType}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        <Link href={`/properties/${item.slug}`} className="hover:text-primary">
                          {item.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground">{item.location}</p>
                      <p className="font-display text-base font-semibold text-primary tabular-nums">
                        {item.priceDisplay}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 5. Property Development & Construction Capability Showcase */}
        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <ArchitecturalImage
                  src="/assets/aistudio/IMG-20261129-WA0004_94343717.jpg"
                  alt="Site grading and road clearance works with heavy earthmoving machinery"
                  containerClassName="aspect-[4/3] rounded-lg"
                  className="object-cover object-top"
                />
                <ArchitecturalImage
                  src="/assets/aistudio/IMG-20261129-WA0026_28f9e346.jpg"
                  alt="Structural concrete and steel canopy construction on site"
                  containerClassName="aspect-[4/3] rounded-lg"
                />
              </div>

              <div className="lg:col-span-6 space-y-5">
                <p className="text-xs font-medium text-primary">Development &amp; Contracting</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  From Feasibility Planning to Supervised Construction Delivery
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Our development and construction workflows bring land evaluation, architectural coordination, structural execution, and milestone quality checks under one accountable corporate umbrella.
                </p>
                <ul className="space-y-2.5 text-sm text-foreground">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>Residential estates, private homes, and commercial facilities</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>Joint-venture structuring with verified urban and suburban landowners</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>Transparent bills of quantities and stage-based site inspections</span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/services/property-development"
                    className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Property Development
                  </Link>
                  <Link
                    href="/services/construction"
                    className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                  >
                    Construction Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Why Work With UTEDECO */}
        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-primary">How We Operate</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Practical Standards That Protect Client Decisions
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: 'Verification First',
                  body: 'Listings, project claims, and property submissions undergo direct administrative review prior to publication.',
                },
                {
                  title: 'Clear Documentation',
                  body: 'We encourage independent legal title checks and registered survey verification across every property transaction.',
                },
                {
                  title: 'Accountable Execution',
                  body: 'Structured schedules, stage inspections, and clear material specifications guide our construction work.',
                },
                {
                  title: 'Direct Communication',
                  body: 'Accessible Abuja office support by phone, WhatsApp, and email for local and diaspora stakeholders.',
                },
              ].map((pillar, idx) => (
                <div key={pillar.title} className="p-6 bg-background border border-border rounded-lg space-y-3">
                  <p className="font-mono text-xs text-primary tabular-nums">0{idx + 1}</p>
                  <h3 className="font-display text-lg font-semibold text-foreground">{pillar.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{pillar.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Strategic Partnerships & Property Owner Submissions */}
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary text-primary-foreground rounded-lg p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary">
                  <Handshake className="w-4 h-4" aria-hidden="true" />
                  <span>Collaborations &amp; Joint Ventures</span>
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                  Partner With Utedeco Global
                </h2>
                <p className="text-sm md:text-base text-primary-foreground/85 leading-relaxed max-w-2xl">
                  We collaborate with private and institutional investors, real estate investment groups, landowners, property developers, financial institutions, construction and infrastructure companies, and international development partners across Nigeria and global markets.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href="/partnerships"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 transition-colors"
                >
                  Apply for Partnership
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/list-your-property"
                  className="min-h-[46px] inline-flex items-center justify-center px-6 py-3 rounded-md border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors"
                >
                  Submit a Property Listing
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 9. Field & Development Portfolio Showcase */}
        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-primary">Field &amp; Project Portfolio</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Residential Builds, Site Works &amp; Construction Progress
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                Open Full Portfolio Gallery
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {projects.length > 0 && (
              <div className="space-y-6">
                {projects.map((proj) => (
                  <article
                    key={proj.id}
                    className="bg-background border border-border rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-5">
                      <ArchitecturalImage
                        src={proj.image?.src}
                        alt={proj.image?.alt || proj.title}
                        containerClassName="h-full min-h-[260px]"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-5">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                          <span className="font-medium text-primary">{proj.category}</span>
                          <span>{proj.status}</span>
                          <span>{proj.location}</span>
                        </div>
                        <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                          {proj.title}
                        </h3>
                        {proj.partner && (
                          <p className="text-sm font-medium text-foreground">
                            Development Partner:{' '}
                            <span className="text-primary">{proj.partner}</span>
                          </p>
                        )}
                        {proj.timeline && (
                          <p className="text-xs text-muted-foreground">{proj.timeline}</p>
                        )}
                        <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                          {proj.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border">
                        <Link
                          href="/investments#investor-enquiry"
                          className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                        >
                          Request Project Dossier
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <Link
                          href="/projects"
                          className="min-h-[42px] inline-flex items-center px-4 py-2.5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-primary transition-colors"
                        >
                          View All Projects &amp; Site Works
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {galleryHighlights.map((item) => (
                <article
                  key={item.id}
                  className="bg-background border border-border rounded-lg overflow-hidden flex flex-col"
                >
                  <Link href="/projects">
                    <ArchitecturalImage
                      src={item.src}
                      alt={item.alt}
                      containerClassName="aspect-[4/3]"
                      className={item.objectTop ? 'object-cover object-top' : 'object-cover'}
                    />
                  </Link>
                  <div className="p-5 space-y-1.5">
                    <p className="text-xs text-muted-foreground">{item.category}</p>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      <Link href="/projects" className="hover:text-primary transition-colors">
                        {item.title}
                      </Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9B. Vision, Community Impact & Business Network */}
        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/editorial/vision-community-impact-desktop.webp"
                mobileSrc="/images/editorial/vision-community-impact-mobile.webp"
                alt="Well-planned contemporary Nigerian residential community with paved roads, green parks, family homes, and pedestrian walkways"
                containerClassName="aspect-[16/9] rounded-lg"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-primary">Long-Term Vision &amp; Community Impact</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Developments Designed Around Enduring Nigerian Communities
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Responsible property development extends beyond individual structures to orderly internal roads, green spaces, neighbourhood liveability, and pathways for everyday professionals to participate in industry growth through the Utedeco Business Network.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/networking"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Explore Business Network
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/about"
                  className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-primary transition-colors"
                >
                  Read Our Corporate Profile
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Insights & Market Guides */}
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-primary">Insights &amp; Guides</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Practical Guidance for Buyers, Owners &amp; Developers
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                Read All Insights
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {articles.map((article) => (
                <article
                  key={article.slug}
                  className="bg-card border border-border rounded-lg overflow-hidden flex flex-col"
                >
                  <Link href={`/blog/${article.slug}`}>
                    <ArchitecturalImage
                      src={article.coverImage}
                      alt={article.coverImageAlt}
                      containerClassName="aspect-[16/10]"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground">
                        {article.category} · {article.readTime}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                        <Link href={`/blog/${article.slug}`} className="hover:text-primary transition-colors">
                          {article.title}
                        </Link>
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-3">{article.excerpt}</p>
                    </div>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      Read Guide
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. Direct Abuja Office Contact Section */}
        <section className="py-16 md:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs font-medium text-primary">Get in Touch</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Start a Conversation With Our Abuja Advisory Desk
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
                  Whether you are acquiring residential or commercial real estate, planning a build, or seeking structured property management, our office is ready to assist.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/contact"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Schedule a Consultation
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={SITE_CONFIG.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md border border-border bg-background text-sm font-medium text-foreground hover:border-primary transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                    WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-background border border-border rounded-lg p-6 md:p-8 space-y-4">
                <div className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-display text-sm font-semibold text-foreground">Utedeco Global</p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      UTEDECO GLOBAL LIMITED · Head Office, Abuja
                    </p>
                  </div>
                </div>
                <div className="space-y-3 pt-2 border-t border-border text-sm text-foreground">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>{SITE_CONFIG.contact.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a href={`tel:${SITE_CONFIG.contact.phoneE164}`} className="hover:text-primary">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-primary break-all">
                      {SITE_CONFIG.contact.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

function propertyFallbackTitle(title: string) {
  return title
}

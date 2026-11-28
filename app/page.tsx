import Link from 'next/link'
import { ArrowRight, Building2, CheckCircle2, Compass, Handshake, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildMetadata, getWebPageSchema } from '@/lib/seo'
import { SERVICES } from '@/lib/data/services'
import { getApprovedProperties } from '@/lib/data/properties'
import { getPublishedProjects } from '@/lib/data/projects'
import { getPublishedArticles } from '@/lib/data/blog'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'UTEDECO Properties | Real Estate, Property Development & Construction in Nigeria',
  description:
    'Building Value. Creating Opportunities. Developing Communities. Trusted real estate sales, property development, construction, investment advisory, and property management in Abuja, Nigeria.',
  path: '/',
  keywords: [
    'UTEDECO Properties',
    'real estate Abuja Nigeria',
    'property development Nigeria',
    'construction company Abuja',
    'property management Abuja',
  ],
})

export default function HomePage() {
  const properties = getApprovedProperties().slice(0, 3)
  const projects = getPublishedProjects().slice(0, 3)
  const articles = getPublishedArticles().slice(0, 3)

  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'UTEDECO Properties | Real Estate, Property Development & Construction in Nigeria',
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
                  Abuja, Nigeria · Real Estate, Property Development &amp; Construction
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-foreground leading-[1.1]">
                  Building Value. Creating Opportunities. Developing Communities.
                </h1>
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                  UTEDECO Properties delivers structured real estate transactions, residential and commercial property development, disciplined construction execution, and ongoing asset stewardship across Nigeria.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/properties"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors whitespace-nowrap"
                  >
                    Explore Properties
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/list-your-property"
                    className="min-h-[46px] inline-flex items-center justify-center px-6 py-3 rounded-md border border-border bg-background text-foreground text-sm font-semibold hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
                  >
                    List Your Property
                  </Link>
                  <Link
                    href="/contact"
                    className="min-h-[46px] inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-primary hover:underline whitespace-nowrap"
                  >
                    Speak With Our Team
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ArchitecturalImage
                  src="/images/hero-home.png"
                  alt="Illustrative contemporary residential residence representing modern property development"
                  priority
                  isIllustrative
                  illustrativeLabel="Illustrative architectural visual · Verified project archive in progress"
                  containerClassName="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-lg"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Company Positioning & Operational Foundations */}
        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-medium text-primary">About UTEDECO Properties</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Structured Real Estate Delivery Rooted in Due Diligence
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-5">
                <p className="text-base text-muted-foreground leading-relaxed">
                  Operating from Lugbe, Abuja, UTEDECO Properties supports homeowners, institutional clients, landowners, and investors across every stage of the property lifecycle—from land evaluation and development planning to construction supervision and long-term property management.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Every client mandate is built on verifiable documentation, practical engineering standards, and direct communication rather than speculative claims.
                </p>
                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                  >
                    Read Our Story &amp; Corporate Principles
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Core Services Grid (01 - 08) */}
        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-primary">Core Capabilities</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Eight Integrated Property, Construction &amp; Advisory Disciplines
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                Explore All Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {SERVICES.map((service) => (
                <article
                  key={service.slug}
                  className="bg-background border border-border rounded-lg p-6 flex flex-col justify-between space-y-5 hover:border-primary/50 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-mono tabular-nums font-medium text-primary">
                        {service.number}
                      </span>
                      {service.pendingConfirmation && (
                        <span>Scope pending confirmation</span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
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
                    Service Details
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
                    alt="UTEDECO Properties verified property listings queue placeholder"
                    showPlaceholder
                    placeholderTitle="Verified Listings Queue"
                    placeholderSubtitle="Properties are published only after title, site, and owner verification."
                    containerClassName="aspect-[16/10] rounded-md"
                  />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-foreground">
                    Direct Property Sourcing &amp; Owner Onboarding
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    UTEDECO Properties avoids publishing unverified listings or placeholder prices. While confirmed listings are prepared for online catalog publication, prospective buyers can submit acquisition criteria and property owners can list assets for direct verification.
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
                      alt={item.images[0]?.alt || item.title}
                      isIllustrative={item.images[0]?.isIllustrative}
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
                  src="/images/drone-aerial-estate.png"
                  alt="Illustrative master-planned residential estate layout"
                  isIllustrative
                  illustrativeLabel="Illustrative estate planning visual"
                  containerClassName="aspect-[4/3] rounded-lg"
                />
                <ArchitecturalImage
                  src="/images/construction-cranes.png"
                  alt="Illustrative structural construction works"
                  isIllustrative
                  illustrativeLabel="Illustrative construction visual"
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

        {/* 6. Interior & Exterior Design Preview (Pending Confirmation Note) */}
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl space-y-3">
              <p className="text-xs font-medium text-primary">Spatial Architecture &amp; Finishing</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Interior &amp; Exterior Design Direction
              </h2>
              <p className="text-base text-muted-foreground leading-relaxed">
                Alongside structural builds, we align interior spatial planning and building facade composition for functional everyday living. Note: Final commercial packages for standalone Interior Design and Exterior Design services are currently pending management confirmation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <ArchitecturalImage
                  src="/images/luxury-apartment-interior.png"
                  alt="Illustrative contemporary apartment living room interior"
                  isIllustrative
                  illustrativeLabel="Illustrative interior concept"
                  containerClassName="aspect-[16/10]"
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>07 · Interior Design</span>
                    <span>Pending management confirmation</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Residential &amp; Corporate Interiors
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Spatial planning, lighting, cabinetry, and durable finish curation coordinated seamlessly with building execution.
                  </p>
                  <Link
                    href="/services/interior-design"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Explore Interior Design Scope
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg overflow-hidden">
                <ArchitecturalImage
                  src="/images/detached-duplex.png"
                  alt="Illustrative modern residential building exterior elevation"
                  isIllustrative
                  illustrativeLabel="Illustrative exterior concept"
                  containerClassName="aspect-[16/10]"
                />
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>08 · Exterior Design</span>
                    <span>Pending management confirmation</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    Facade &amp; Compound Architecture
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Elevation styling, climate-durable exterior claddings, driveway circulation, and outdoor courtyard planning.
                  </p>
                  <Link
                    href="/services/exterior-design"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                  >
                    Explore Exterior Design Scope
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Why Work With UTEDECO (Authentic Principles, Zero Fabricated Metrics) */}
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
                  Partner With UTEDECO Properties
                </h2>
                <p className="text-sm md:text-base text-primary-foreground/85 leading-relaxed max-w-2xl">
                  We work alongside verified landowners, real estate brokers, contractors, design specialists, and corporate partners on sales representation and development opportunities across Nigeria.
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

        {/* 9. Selected Projects Archive Notice */}
        <section className="py-16 md:py-24 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <p className="text-xs font-medium text-primary">Project Portfolio</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Development &amp; Construction Records
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                Open Projects Portfolio
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {projects.length === 0 ? (
              <div className="bg-background border border-border rounded-lg p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-start gap-4 max-w-2xl">
                  <div className="w-11 h-11 rounded-md bg-card border border-border flex items-center justify-center text-primary shrink-0 mt-0.5">
                    <Compass className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Verified Project Documentation Pending Publication
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      UTEDECO Properties publishes project records only with confirmed site photography and verified project parameters. Browse our project categories or request a private capability overview from our team.
                    </p>
                  </div>
                </div>
                <Link
                  href="/projects"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-primary transition-colors whitespace-nowrap shrink-0"
                >
                  View Portfolio Categories
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((proj) => (
                  <article key={proj.id} className="bg-background border border-border rounded-lg p-6 space-y-2">
                    <p className="text-xs text-muted-foreground">
                      {proj.category} · {proj.status}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-foreground">{proj.title}</h3>
                    <p className="text-sm text-muted-foreground">{proj.summary}</p>
                  </article>
                ))}
              </div>
            )}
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
                      isIllustrative={article.coverIsIllustrative}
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
                    <p className="font-display text-sm font-semibold text-foreground">UTEDECO Properties</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Head Office</p>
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

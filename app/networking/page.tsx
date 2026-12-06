import Link from 'next/link'
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Globe2,
  Handshake,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'
import { buildMetadata, getBreadcrumbSchema, getWebPageSchema } from '@/lib/seo'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { ArchitecturalImage } from '@/components/ArchitecturalImage'
import { JsonLd } from '@/components/JsonLd'

export const metadata = buildMetadata({
  title: 'Utedeco Business Network | Your Network. Your Opportunity. Your Growth.',
  description:
    'Join a growing network of ambitious individuals connecting verified real estate opportunities, marketing properties, and growing alongside Utedeco Global.',
  path: '/networking',
  keywords: [
    'Utedeco Business Network',
    'Nigeria real estate networking',
    'Abuja property marketing network',
    'real estate affiliate platform Nigeria',
    'Utedeco Global app',
  ],
})

const ELIGIBLE_MEMBERS = [
  {
    icon: Briefcase,
    title: 'Independent Property Marketers & Consultants',
    detail:
      'Licensed or aspiring property advisors looking to connect qualified buyers and tenants with verified real estate inventory.',
  },
  {
    icon: Users,
    title: 'Diaspora & Cross-Border Connectors',
    detail:
      'Professionals abroad introducing colleagues, investors, and families seeking transparent Nigerian property acquisition channels.',
  },
  {
    icon: Globe2,
    title: 'Corporate & Community Entrepreneurs',
    detail:
      'Business owners, digital marketers, and institutional contacts who encounter land, development, or tenancy mandates in their daily work.',
  },
  {
    icon: Handshake,
    title: 'Registered Landowners & Project Scouts',
    detail:
      'Individuals with direct access to genuine land parcels, joint-venture opportunities, or commercial development prospects.',
  },
]

const PARTICIPATION_STEPS = [
  {
    step: '01',
    title: 'Register & Complete Advisor Screening',
    detail:
      'Submit your profile through our network onboarding desk so we confirm your contact details and alignment with ethical representation standards.',
    src: '/images/editorial/networking-walkthrough-studio-desktop.webp',
    mobileSrc: '/images/editorial/networking-walkthrough-studio-mobile.webp',
    alt: 'Young Nigerian real estate advisors collaborating over tablets and onboarding briefs inside a modern studio',
    objectTop: true,
  },
  {
    step: '02',
    title: 'Access Approved Opportunity Briefs',
    detail:
      'Receive factual property sheets, site inspection windows, and verified project summaries approved by management before outreach.',
    src: '/images/editorial/investors-hero-desktop.webp',
    mobileSrc: '/images/editorial/investors-hero-mobile.webp',
    alt: 'Advisor reviewing verified property dossiers, stone material samples, and portfolio planning notes',
    objectTop: true,
  },
  {
    step: '03',
    title: 'Coordinate Guided Physical Site Walkthroughs',
    detail:
      'Bring prospective buyers, investors, or diaspora representatives to active estates and development corridors alongside our Abuja team.',
    src: '/assets/aistudio/IMG-20261129-WA0037_c629dcb4.jpg',
    alt: 'Utedeco site engineers and network advisors inspecting active construction works with stakeholders',
    objectTop: true,
  },
  {
    step: '04',
    title: 'Support Legal & Survey Verification',
    detail:
      'Every prospect introduced through the network is guided to independent title review and boundary verification prior to commitment.',
    src: '/assets/aistudio/IMG-20261129-WA0006_0b39c4f9.jpg',
    alt: 'Technical land surveying and perimeter boundary check on site',
    objectTop: true,
  },
  {
    step: '05',
    title: 'Plot Allocation & Document Execution',
    detail:
      'Track milestone progress transparently as formal buyer agreements and plot allocation documents are issued in Abuja.',
    src: '/assets/aistudio/IMG-20261129-WA0053_749d6ee1.jpg',
    alt: 'Formal property plot allocation documentation handover on a residential estate site',
    objectTop: true,
  },
  {
    step: '06',
    title: 'Completed Handover & Commission Settlement',
    detail:
      'Once transactions settle and documentation concludes, agreed commission terms are fulfilled cleanly with ongoing relationship support.',
    src: '/assets/aistudio/IMG-20261129-WA0014_ac599d08.jpg',
    alt: 'Completed modern residential property with paved courtyard prepared for homeowner handover',
  },
]

const COMMISSION_PRINCIPLES = [
  {
    title: 'Transaction-Verified Settlement',
    detail:
      'Proposed referral compensation applies strictly upon completed, documented transactions rather than unverified leads or registration volume.',
  },
  {
    title: 'Published Mandates Only',
    detail:
      'Members market approved residential, commercial, land, and development opportunities with accurate specifications and zero inflated claims.',
  },
  {
    title: 'Written Onboarding Terms',
    detail:
      'Applicable commission tiers, split frameworks for co-brokerage, and payout timelines are issued in writing before active participation.',
  },
]

const DEVELOPMENT_PILLARS = [
  'Structured product briefings covering Abuja corridors, title verification standards, and client advisory basics',
  'Performance-based recognition gatherings acknowledging integrity, sustained client service, and closed mandates',
  'Direct advisory desk support for complex commercial, diaspora, or joint-venture introductions',
  'Access to upcoming digital tools built to organize verified briefs, client registrations, and milestone tracking',
]

export default function NetworkingPage() {
  return (
    <>
      <JsonLd
        data={getWebPageSchema({
          title: 'Utedeco Business Network | Your Network. Your Opportunity. Your Growth.',
          description:
            'Overview of the Utedeco Global Business Network, member participation, ethical property marketing, proposed commissions, and upcoming digital platform.',
          path: '/networking',
        })}
      />
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Networking', path: '/networking' },
        ])}
      />
      <SiteHeader />

      <main className="overflow-x-clip">
        {/* 1. Hero — Introduction to the UTEDECO Business Network */}
        <section className="bg-charcoal text-white border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-22 lg:py-26">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs md:text-sm font-medium text-secondary tracking-wide">
                  Utedeco Business Network · {SITE_CONFIG.legalName}
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white">
                  Your Network. Your Opportunity. Your Growth.
                </h1>
                <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-xl">
                  Join a growing network of ambitious individuals who want to connect opportunities, market properties and grow alongside Utedeco Global (operating commercially as UTEDECO Properties).
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href="/affiliate#affiliate-register"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 transition-colors whitespace-nowrap"
                  >
                    Register for Early Network Access
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#how-it-works"
                    className="min-h-[46px] inline-flex items-center justify-center px-5 py-3 rounded-md border border-white/25 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    How the Network Works
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6">
                <ArchitecturalImage
                  src="/images/editorial/networking-event-desktop.webp"
                  mobileSrc="/images/editorial/networking-event-mobile.webp"
                  alt="Nigerian real estate professionals and business leaders collaborating at a contemporary corporate networking reception"
                  priority
                  containerClassName="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] rounded-lg border-white/15"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 1B & 2. Network Overview + Who Can Become a Member */}
        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-medium text-primary">01 · Network Philosophy</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Connecting Ambition With Real Asset Opportunities
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
                <p>
                  The Utedeco Business Network is designed as an ethical bridge between reputable property developments and motivated connectors across Nigeria and the diaspora. Rather than informal word-of-mouth guesswork, members work from verified property briefs supported by our Abuja advisory desk.
                </p>
                <p>
                  Whether you are building a real estate marketing practice or introducing corporate and private capital contacts to structured opportunities, every collaboration is anchored on professionalism, transparency, and verifiable assets.
                </p>
              </div>
            </div>

            <div className="pt-8 border-t border-border space-y-8">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-primary">02 · Eligibility</p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                  Who Can Become a Member?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {ELIGIBLE_MEMBERS.map((member) => {
                  const Icon = member.icon
                  return (
                    <article
                      key={member.title}
                      className="bg-card border border-border rounded-lg p-6 space-y-3"
                    >
                      <div className="w-10 h-10 rounded-md bg-muted flex items-center justify-center text-primary">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-foreground">
                        {member.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{member.detail}</p>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 3. How Members Participate — 6-Image Walkthrough */}
        <section id="how-it-works" className="py-16 md:py-22 bg-card border-b border-border scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-medium text-primary">03 · Step-by-Step Visual Walkthrough</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                How the Utedeco Business Network Works
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Follow the six practical stages from member onboarding through verified site inspection, buyer due diligence, and transaction settlement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PARTICIPATION_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="bg-background border border-border rounded-lg overflow-hidden flex flex-col"
                >
                  <ArchitecturalImage
                    src={item.src}
                    mobileSrc={item.mobileSrc}
                    alt={item.alt}
                    containerClassName="aspect-[16/10]"
                    className={item.objectTop ? 'object-cover object-top' : 'object-cover'}
                  />
                  <div className="p-6 space-y-2.5 flex-1">
                    <p className="font-mono text-xs font-semibold text-primary tabular-nums">
                      Step {item.step}
                    </p>
                    <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. How Property Marketing Works (with Mobile App / Marketer Photo) */}
        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/editorial/networking-mobile-app-desktop.webp"
                mobileSrc="/images/editorial/networking-mobile-app-mobile.webp"
                alt="Nigerian real estate marketer holding a smartphone displaying a clean residential listing interface inside a sunlit office"
                containerClassName="aspect-[16/9] rounded-lg"
              />
            </div>
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium text-primary">04 · Ethical Property Marketing</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                How Property Marketing Works Inside the Network
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Credibility is the foundation of sustainable real estate referrals. Network members receive structured marketing packs—accurate plot dimensions, documented title status, site inspection windows, and verified location context—so every prospect receives truthful guidance from the first conversation.
              </p>
              <ul className="space-y-2.5 text-sm text-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                  <span>Verified property dossiers ready for instant digital sharing</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                  <span>Coordinated Abuja physical site visits led by our advisory desk</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                  <span>Direct client registration preventing referral overlap or disputes</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Proposed Commission Opportunities */}
        <section className="py-16 md:py-22 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-2">
                <p className="text-xs font-medium text-primary">05 · Commercial Alignment</p>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                  Proposed Commission Opportunities
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm text-muted-foreground leading-relaxed">
                Compensation structures are proposed on a transparent, transaction-completed basis and confirmed in writing upon onboarding. No sign-up fee is charged to apply.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COMMISSION_PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="bg-background border border-border rounded-lg p-6 space-y-2.5"
                >
                  <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Incentives, Rewards & Professional Development */}
        <section className="py-16 md:py-22 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-primary">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>06 · Recognition &amp; Capacity Building</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                Incentives, Rewards &amp; Professional Development
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Long-term network growth comes from continuous learning and formal recognition of integrity. As the Utedeco Business Network expands, members gain access to structured training sessions, executive recognition events, and performance milestone incentives tied strictly to verified sales and partnerships.
              </p>
              <ul className="space-y-2.5 text-sm text-foreground pt-1">
                {DEVELOPMENT_PILLARS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <ArchitecturalImage
                src="/images/editorial/networking-recognition-desktop.webp"
                mobileSrc="/images/editorial/networking-recognition-mobile.webp"
                alt="Accomplished Nigerian property marketing professional congratulated by executives during a formal recognition event"
                containerClassName="aspect-[16/9] rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* 7. Vision for Creating Opportunities */}
        <section className="py-16 md:py-22 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <ArchitecturalImage
                src="/images/editorial/networking-global-virtual-desktop.webp"
                mobileSrc="/images/editorial/networking-global-virtual-mobile.webp"
                alt="Nigerian and international real estate executives collaborating over architectural masterplans via video conference in Abuja"
                containerClassName="aspect-[16/9] rounded-lg"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-primary">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>07 · Shared Value Across Borders</span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground tracking-tight">
                A Nigerian Network Built for Cross-Border Reach
              </h2>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                Real estate opportunity should not be limited by geography or opaque intermediaries. By combining on-ground verification in Abuja with structured virtual collaboration, Utedeco Global enables network members locally and internationally to participate in credible property transactions with confidence.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-sm font-semibold">
                <Link href="/investments" className="text-primary hover:underline inline-flex items-center gap-1.5">
                  Explore Investor Relations
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link href="/partnerships" className="text-foreground hover:text-primary inline-flex items-center gap-1.5">
                  Strategic Partnerships
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 8. App Launch Announcement & Next Action */}
        <section className="py-16 md:py-22 bg-primary text-primary-foreground">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary">
              <Smartphone className="w-4 h-4" aria-hidden="true" />
              <span>08 · Digital Platform &amp; App Announcement</span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight max-w-3xl">
              The Utedeco Business Network App Is in Active Preparation
            </h2>
            <p className="text-sm md:text-base text-primary-foreground/85 leading-relaxed max-w-3xl">
              We are preparing a dedicated digital platform to streamline member onboarding, verified listing distribution, client referral tracking, and transparent commission updates. While the mobile and web platform completes final internal preparations, prospective network members can apply today through our active Affiliate &amp; Partner onboarding desk.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/affiliate#affiliate-register"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-secondary text-secondary-foreground text-sm font-semibold hover:bg-secondary/90 transition-colors whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Join the Pre-Launch Network
              </Link>
              <Link
                href="/contact?service=business-consultancy"
                className="min-h-[46px] inline-flex items-center justify-center px-6 py-3 rounded-md border border-white/30 text-white text-sm font-medium hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                Request Network Briefing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  )
}

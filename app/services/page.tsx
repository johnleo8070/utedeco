import { Hero } from '@/components/Hero'
import { CardsSection } from '@/components/CardsSection'
import { CTA } from '@/components/CTA'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import {
  Building2,
  Hammer,
  TrendingUp,
  Home,
  Briefcase,
  Leaf,
  Users,
  Shield,
  Zap,
  Target,
} from 'lucide-react'

export const metadata = {
  title: 'Services | Utedeco Properties - Real Estate Solutions',
  description: 'Comprehensive real estate and business services including property development, construction, investment advisory, and management.',
}

export default function Services() {
  const mainServices = [
    {
      id: 'sales',
      title: 'Real Estate Sales & Marketing',
      description:
        'Expert property sales and marketing services connecting buyers with their perfect properties. Our market-leading team leverages technology and deep market knowledge.',
      image: '/images/contract-signing.png',
      icon: <Building2 className="w-6 h-6 text-white" />,
      features: [
        'Property valuation and market analysis',
        'Strategic marketing and listing management',
        'Buyer matching and negotiations',
        'Legal documentation support',
        'Post-sale consultation',
      ],
      link: { label: 'Get started', href: '/contact' },
    },
    {
      id: 'development',
      title: 'Property Development',
      description:
        'Strategic property development projects that create lasting community value. We conceptualize, plan, and execute developments that set new standards.',
      image: '/images/construction-cranes.png',
      icon: <Hammer className="w-6 h-6 text-white" />,
      features: [
        'Land acquisition and site analysis',
        'Master planning and design coordination',
        'Infrastructure development',
        'Regulatory compliance and approvals',
        'Quality assurance programs',
      ],
      link: { label: 'Explore projects', href: '/projects' },
    },
    {
      id: 'construction',
      title: 'Construction & Project Management',
      description:
        'World-class construction expertise delivering premium quality projects. We manage every phase from planning to handover with precision.',
      image: '/images/civil-engineers.png',
      icon: <Hammer className="w-6 h-6 text-white" />,
      features: [
        'Comprehensive project management',
        'Quality control and inspections',
        'Timeline and budget adherence',
        'Health and safety compliance',
        'Modern construction techniques',
      ],
      link: { label: 'Learn more', href: '/contact' },
    },
    {
      id: 'advisory',
      title: 'Investment Advisory & Consulting',
      description:
        'Professional investment guidance helping maximize returns on real estate investments. Our experts provide market insights and strategic recommendations.',
      image: '/images/investment-consultation.png',
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      features: [
        'Market research and trend analysis',
        'Investment opportunity identification',
        'ROI projections and risk assessment',
        'Portfolio diversification strategy',
        'Exit strategy planning',
      ],
      link: { label: 'Schedule consultation', href: '/contact' },
    },
    {
      id: 'management',
      title: 'Property & Facility Management',
      description:
        'Comprehensive property management ensuring optimal performance and tenant satisfaction. We handle operations so you can focus on growth.',
      image: '/images/modern-office-reception.png',
      icon: <Home className="w-6 h-6 text-white" />,
      features: [
        'Tenant management and relations',
        'Maintenance and repairs coordination',
        'Financial management and reporting',
        'Legal compliance and regulations',
        '24/7 emergency support',
      ],
      link: { label: 'Request proposal', href: '/contact' },
    },
    {
      id: 'consultancy',
      title: 'Business Consultancy Services',
      description:
        'Strategic business consulting for real estate ventures and corporate expansion. We help businesses achieve their real estate objectives.',
      image: '/images/female-architect.png',
      icon: <Briefcase className="w-6 h-6 text-white" />,
      features: [
        'Real estate strategy development',
        'Market entry and expansion planning',
        'Feasibility studies and analysis',
        'Stakeholder engagement',
        'Implementation and oversight',
      ],
      link: { label: 'Discuss your needs', href: '/contact' },
    },
  ]

  const additionalServices = [
    {
      icon: <Leaf className="w-8 h-8 text-primary" />,
      title: 'Sustainable Development',
      description: 'Environmentally conscious projects designed for long-term sustainability and community benefit.',
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: 'Joint Ventures',
      description: 'Strategic partnerships enabling mutual growth and shared success in real estate development.',
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: 'Legal & Compliance',
      description: 'Comprehensive legal support ensuring all transactions and developments meet regulatory requirements.',
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: 'Smart Building Solutions',
      description: 'Integration of modern technology for efficient, connected, and intelligent properties.',
    },
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: 'Specialized Valuations',
      description: 'Expert property valuations for transactions, financing, taxation, and insurance purposes.',
    },
    {
      icon: <Briefcase className="w-8 h-8 text-primary" />,
      title: 'Corporate Real Estate',
      description: 'Tailored solutions for corporate real estate strategy, acquisition, and portfolio management.',
    },
  ]

  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        {/* Hero Section */}
        <Hero
          title="Comprehensive Real Estate Solutions"
          subtitle="Our Services"
          description="From property sales to investment advisory, construction management to business consulting - we offer complete real estate and business solutions."
          image="/images/drone-aerial-estate.png"
          imageAlt="Drone aerial view of premium estate development"
        />

        {/* Main Services */}
        <CardsSection
          title="Core Services"
          subtitle="What We Offer"
          description="Comprehensive solutions designed to meet every real estate and business need."
          cards={mainServices}
          cols={2}
        />

        {/* Additional Services Grid */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Specialized Services</h2>
              <p className="text-lg text-muted-foreground mt-4">Tailored solutions for specific needs</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {additionalServices.map((service, i) => (
                <div
                  key={i}
                  className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-all"
                >
                  <div className="mb-4">{service.icon}</div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Our Services */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Why Choose Our Services?
                </h2>
                <ul className="space-y-4">
                  {[
                    'Experienced team with 6+ years in real estate industry',
                    'Proven track record with 500+ completed projects',
                    'Comprehensive range of services under one roof',
                    'Transparent pricing and clear communication',
                    'Commitment to excellence and client satisfaction',
                    'Latest technology and best practices',
                    'Regulatory compliance and legal expertise',
                    'Post-transaction support and follow-up',
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center mt-1">
                        <span className="w-2 h-2 bg-charcoal rounded-full" />
                      </div>
                      <span className="text-lg text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-primary to-secondary rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-6">Our Approach</h3>
                <p className="mb-6 text-lg leading-relaxed">
                  We believe in building long-term partnerships with our clients. Each service is tailored to your specific needs, backed by our expertise and commitment to excellence.
                </p>
                <p className="text-lg leading-relaxed">
                  Whether you&apos;re an individual investor, corporate client, or business partner, we have the knowledge, experience, and resources to help you achieve your real estate objectives.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTA
          title="Ready to Get Started?"
          description="Let our experts help you navigate your real estate journey. Contact us today for a personalized consultation."
          buttons={[
            { label: 'Request Consultation', href: '/contact', variant: 'primary' },
            { label: 'View Our Portfolio', href: '/projects', variant: 'secondary' },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

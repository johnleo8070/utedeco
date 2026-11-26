import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { CardsSection } from '@/components/CardsSection'
import { Testimonials } from '@/components/Testimonials'
import { CTA } from '@/components/CTA'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { Building2, Hammer, TrendingUp, Home, Briefcase } from 'lucide-react'

export const metadata = {
  title: 'Utedeco Properties | Premium Real Estate Solutions Nigeria',
  description: 'Building Value. Creating Opportunities. Developing Communities. Premium real estate solutions, property development, and investment advisory services.',
}

export default function HomePage() {
  const services = [
    {
      id: 'sales',
      title: 'Real Estate Sales',
      description: 'Expert property sales and marketing services connecting buyers with their dream properties.',
      image: '/images/businessman-consultant.png',
      icon: <Building2 className="w-6 h-6 text-white" />,
      features: ['Market analysis', 'Property valuation', 'Marketing strategy', 'Buyer matching'],
      link: { label: 'Learn more', href: '/services#sales' },
    },
    {
      id: 'development',
      title: 'Property Development',
      description: 'Strategic property development projects that create lasting value and community growth.',
      image: '/images/construction-cranes.png',
      icon: <Hammer className="w-6 h-6 text-white" />,
      features: ['Land acquisition', 'Master planning', 'Infrastructure', 'Quality assurance'],
      link: { label: 'Learn more', href: '/services#development' },
    },
    {
      id: 'construction',
      title: 'Construction Services',
      description: 'World-class construction expertise delivering premium quality projects on time and budget.',
      image: '/images/premium-construction.png',
      icon: <Hammer className="w-6 h-6 text-white" />,
      features: ['Project management', 'Quality control', 'Timeline adherence', 'Safety standards'],
      link: { label: 'Learn more', href: '/services#construction' },
    },
    {
      id: 'advisory',
      title: 'Investment Advisory',
      description: 'Professional investment guidance helping clients maximize returns on real estate investments.',
      image: '/images/investment-consultation.png',
      icon: <TrendingUp className="w-6 h-6 text-white" />,
      features: ['Market insights', 'ROI analysis', 'Risk assessment', 'Portfolio building'],
      link: { label: 'Learn more', href: '/services#advisory' },
    },
    {
      id: 'management',
      title: 'Property Management',
      description: 'Comprehensive property management ensuring optimal performance and tenant satisfaction.',
      image: '/images/property-management-team.png',
      icon: <Home className="w-6 h-6 text-white" />,
      features: ['Maintenance', 'Tenant management', 'Finance handling', 'Legal compliance'],
      link: { label: 'Learn more', href: '/services#management' },
    },
    {
      id: 'consultancy',
      title: 'Business Consultancy',
      description: 'Strategic business consulting for real estate ventures and corporate expansion.',
      image: '/images/investment-meeting.png',
      icon: <Briefcase className="w-6 h-6 text-white" />,
      features: ['Business planning', 'Market entry', 'Growth strategy', 'Implementation support'],
      link: { label: 'Learn more', href: '/services#consultancy' },
    },
  ]

  const projects = [
    {
      id: 'luxury',
      title: 'Luxury Estate Development',
      description: 'Premium residential development featuring modern architecture, world-class amenities, and sustainable design.',
      image: '/images/luxury-estate-1.png',
      features: ['100+ units', 'Gated community', 'Golf course', 'Smart homes'],
      link: { label: 'View details', href: '/projects#luxury' },
    },
    {
      id: 'commercial',
      title: 'Commercial Office Complex',
      description: 'State-of-the-art commercial building designed for modern businesses and corporate headquarters.',
      image: '/images/highrise-commercial.png',
      features: ['50,000 sqm', 'Green building', 'Modern infrastructure', 'Premium location'],
      link: { label: 'View details', href: '/projects#commercial' },
    },
    {
      id: 'residential',
      title: 'Residential Apartments',
      description: 'Contemporary residential apartments offering comfort, security, and community living.',
      image: '/images/gated-community.png',
      features: ['500+ units', 'Recreational areas', 'Security 24/7', 'Sustainability focus'],
      link: { label: 'View details', href: '/projects#residential' },
    },
    {
      id: 'industrial',
      title: 'Industrial Development',
      description: 'Strategic industrial park development supporting business and manufacturing growth.',
      image: '/images/drone-aerial-estate.png',
      features: ['20 hectares', 'Modern facilities', 'Logistics hub', 'Enterprise zone'],
      link: { label: 'View details', href: '/projects#industrial' },
    },
  ]

  const testimonials = [
    {
      id: '1',
      name: 'Chisom Okafor',
      role: 'Real Estate Investor',
      image: '/images/businessman-consultant.png',
      content: 'Utedeco Properties exceeded my expectations with their professional approach and exceptional service. My investment has appreciated significantly, and their team was supportive throughout the entire process.',
      rating: 5,
    },
    {
      id: '2',
      name: 'Amara Adeyemi',
      role: 'Business Executive',
      image: '/images/female-architect.png',
      content: 'The transparency and integrity shown by Utedeco Properties is remarkable. They helped me find the perfect property for my business headquarters. Highly recommended!',
      rating: 5,
    },
    {
      id: '3',
      name: 'David Okonkwo',
      role: 'Property Developer',
      image: '/images/investment-meeting.png',
      content: 'Working with Utedeco on joint venture projects has been a game-changer for our business. Their expertise, professionalism, and commitment to excellence are unmatched.',
      rating: 5,
    },
  ]

  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        {/* Hero Section */}
        <Hero
          title="Building Value. Creating Opportunities."
          subtitle="Premium Real Estate Solutions"
          description="Utedeco Properties delivers trusted real estate solutions, property development, construction, investment advisory, and business consultancy designed to create sustainable wealth for individuals and businesses across Nigeria."
          image="/images/nigerian-skyline-sunset.png"
          imageAlt="Modern Nigerian skyline at sunset showcasing luxury development"
          buttons={[
            { label: 'Explore Properties', href: '/projects', variant: 'primary' },
            { label: 'Contact Us', href: '/contact', variant: 'secondary' },
          ]}
        />

        {/* Stats Section */}
        <Stats
          title="6+ Years of Excellence"
          subtitle="Our Track Record"
          stats={[
            { value: '6', label: 'Years Experience', suffix: '+' },
            { value: '500', label: 'Projects Completed', suffix: '+' },
            { value: '2000', label: 'Happy Clients', suffix: '+' },
            { value: '100', label: 'Client Satisfaction', suffix: '%' },
          ]}
        />

        {/* Services Section */}
        <CardsSection
          title="Our Premium Services"
          subtitle="What We Offer"
          description="Comprehensive real estate and business solutions designed to meet your unique needs and goals."
          cards={services}
          cols={3}
        />

        {/* Featured Projects */}
        <CardsSection
          title="Featured Projects"
          subtitle="Portfolio Highlights"
          description="Showcase of our most prestigious developments representing excellence in design and execution."
          cards={projects}
          cols={2}
        />

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Why Choose Utedeco?
                </h2>
                <ul className="space-y-4">
                  {[
                    'Professional and experienced team with proven track record',
                    'Transparent processes and honest dealings',
                    'Premium quality construction and development standards',
                    'Trusted investments with guaranteed returns',
                    'Strategic partnerships with industry leaders',
                    'Excellent customer support and aftercare services',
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
              <div className="relative overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-10 blur-2xl pointer-events-none" />
                <div className="relative bg-card rounded-2xl p-8 shadow-xl border border-border">
                  <h3 className="text-2xl font-bold text-card-foreground mb-4">Our Commitment</h3>
                  <p className="text-muted-foreground mb-6">
                    We are committed to delivering exceptional value through integrity, innovation, and professionalism. Every project reflects our dedication to excellence and client satisfaction.
                  </p>
                  <p className="text-muted-foreground">
                    Your success is our success. We work as partners to achieve your real estate and business objectives.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <Testimonials
          title="Client Testimonials"
          subtitle="Voices of Success"
          testimonials={testimonials}
        />

        {/* CTA Section */}
        <CTA
          title="Ready to Invest?"
          description="Let&apos;s build your future together. Contact our team today to explore opportunities that align with your vision."
          buttons={[
            { label: 'Request Consultation', href: '/contact', variant: 'primary' },
            { label: 'View Projects', href: '/projects', variant: 'secondary' },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

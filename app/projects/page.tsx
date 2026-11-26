import { Hero } from '@/components/Hero'
import { Gallery } from '@/components/Gallery'
import { CTA } from '@/components/CTA'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'

export const metadata = {
  title: 'Projects Portfolio | Utedeco Properties',
  description: 'Explore our portfolio of premium real estate projects including luxury estates, commercial complexes, residential developments, and industrial parks.',
}

export default function Projects() {
  const allProjects = [
    {
      id: 'luxury-estate',
      title: 'Premium Luxury Estate Development',
      category: 'Residential',
      location: 'Lagos, Ikoyi',
      description:
        'Exclusive gated community featuring 100+ luxury residential units with world-class amenities, modern architecture, and sustainable design principles.',
      image: '/images/gated-community.png',
      imageAlt: 'Smart gated community with luxury residential units',
      status: 'completed' as const,
      amenities: ['Golf Course', 'Smart Homes', 'Security 24/7', 'Recreation', 'Green Spaces'],
      link: { label: 'View details', href: '#' },
    },
    {
      id: 'commercial-complex',
      title: 'State-of-the-Art Commercial Complex',
      category: 'Commercial',
      location: 'Lagos, Victoria Island',
      description:
        'Modern office building spanning 50,000 sqm designed for corporate headquarters and premium office space with latest infrastructure.',
      image: '/images/highrise-commercial.png',
      imageAlt: 'High-rise commercial office building with modern architecture',
      status: 'completed' as const,
      amenities: ['Green Building', 'Modern Offices', 'Premium Location', 'Sustainability'],
      link: { label: 'View details', href: '#' },
    },
    {
      id: 'residential-apartments',
      title: 'Contemporary Residential Apartments',
      category: 'Residential',
      location: 'Lagos, Lekki',
      description:
        'Large-scale residential complex offering 500+ apartments with recreational facilities, 24/7 security, and community spaces for modern living.',
      image: '/images/luxury-apartment-interior.png',
      imageAlt: 'Luxury apartment interior with premium finishes and city views',
      status: 'completed' as const,
      amenities: ['500+ Units', 'Recreation', 'Security', 'Community Spaces'],
      link: { label: 'View details', href: '#' },
    },
    {
      id: 'industrial-park',
      title: 'Strategic Industrial Development Park',
      category: 'Industrial',
      location: 'Lagos, Epe',
      description:
        'Modern 20-hectare industrial park with world-class facilities, logistics hub, and enterprise zone infrastructure supporting manufacturing and business.',
      image: '/images/estate-entrance-gate.png',
      imageAlt: 'Beautiful landscaped estate entrance gate showcasing professional development',
      status: 'ongoing' as const,
      amenities: ['20 Hectares', 'Logistics Hub', 'Enterprise Zone', 'Modern Facilities'],
      link: { label: 'View details', href: '#' },
    },
  ]

  const projectStats = [
    { label: 'Projects Completed', value: '450+' },
    { label: 'Ongoing Projects', value: '35+' },
    { label: 'Properties Developed', value: '8,000+' },
    { label: 'Total Investment Value', value: '$2.5B+' },
  ]

  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        {/* Hero Section */}
        <Hero
          title="Our Project Portfolio"
          subtitle="Featured Developments"
          description="Explore our impressive portfolio of premium real estate projects showcasing excellence in design, execution, and sustainable development across Nigeria."
          image="/images/luxury-estate-1.png"
          imageAlt="Luxury estate development showcasing premium residential properties"
        />

        {/* Gallery */}
        <Gallery
          title="Featured Projects"
          subtitle="Portfolio Showcase"
          items={allProjects}
          columns={2}
        />

        {/* Project Statistics */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Track Record</h2>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              {projectStats.map((stat, i) => (
                <div key={i} className="bg-card rounded-xl p-8 shadow-sm border border-border text-center">
                  <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <p className="text-lg font-semibold text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Project Categories */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Project Categories</h2>
              <p className="text-lg text-muted-foreground mt-4">
                Diverse portfolio spanning multiple real estate sectors
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {[
                {
                  icon: '🏘️',
                  title: 'Luxury Estates',
                  description: 'Premium residential communities with world-class amenities',
                },
                {
                  icon: '🏢',
                  title: 'Commercial',
                  description: 'Modern office buildings and commercial complexes',
                },
                {
                  icon: '🏠',
                  title: 'Residential',
                  description: 'Apartment complexes and residential developments',
                },
                {
                  icon: '🏭',
                  title: 'Industrial',
                  description: 'Industrial parks and manufacturing facilities',
                },
              ].map((category, i) => (
                <div
                  key={i}
                  className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-all text-center"
                >
                  <div className="text-5xl mb-4">{category.icon}</div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3">{category.title}</h3>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Our Projects */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Why Our Projects Stand Out
                </h2>
                <ul className="space-y-4">
                  {[
                    'Premier locations in high-demand areas',
                    'Architectural excellence and modern design',
                    'Sustainable and eco-friendly construction',
                    'World-class amenities and facilities',
                    'Rigorous quality control standards',
                    'Timely project delivery',
                    'Post-completion support and warranty',
                    'Strong appreciation potential',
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
                <h3 className="text-3xl font-bold mb-6">Investment Opportunity</h3>
                <p className="mb-6 text-lg leading-relaxed">
                  Our projects are not just properties—they are investments with strong appreciation potential and strategic location advantages.
                </p>
                <p className="text-lg leading-relaxed">
                  With 15+ years of experience and a proven track record of successful projects, your investment with us is backed by expertise and integrity.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTA
          title="Find Your Perfect Property"
          description="Browse our portfolio and discover the ideal real estate investment or residential property for your needs."
          buttons={[
            { label: 'Contact Sales', href: '/contact', variant: 'primary' },
            { label: 'Schedule Tour', href: '/contact', variant: 'secondary' },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

import { Hero } from '@/components/Hero'
import { Stats } from '@/components/Stats'
import { CTA } from '@/components/CTA'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import Image from 'next/image'
import { CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'About Utedeco Properties | Our Story and Vision',
  description: 'Learn about Utedeco Properties mission, vision, and values driving excellence in Nigerian real estate.',
}

export default function About() {
  const coreValues = [
    {
      title: 'Integrity',
      description: 'Honest, transparent dealings in all business relationships and transactions.',
    },
    {
      title: 'Innovation',
      description: 'Forward-thinking solutions embracing modern technologies and best practices.',
    },
    {
      title: 'Professionalism',
      description: 'Expert team delivering exceptional service with attention to detail.',
    },
    {
      title: 'Excellence',
      description: 'Commitment to highest quality standards in every project and interaction.',
    },
    {
      title: 'Customer Focus',
      description: 'Deep understanding and prioritization of client needs and satisfaction.',
    },
  ]

  const timeline = [
    {
      year: '2020',
      title: 'Founded',
      description: 'Utedeco Properties established with vision to transform Nigerian real estate landscape.',
    },
    {
      year: '2012',
      title: 'Expansion',
      description: 'Expanded operations across major cities, launched first luxury residential project.',
    },
    {
      year: '2016',
      title: 'Recognition',
      description: 'Recognized as leading real estate developer, won multiple industry awards.',
    },
    {
      year: '2020',
      title: 'Diversification',
      description: 'Expanded into commercial and industrial development, launched investment fund.',
    },
    {
      year: '2023',
      title: 'Market Leader',
      description: 'Became market leader in premium real estate with 500+ completed projects.',
    },
  ]

  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        {/* Hero Section */}
        <Hero
          title="Our Story of Excellence"
          subtitle="About Utedeco Properties"
          description="Building lasting legacy through integrity, innovation, and unwavering commitment to excellence in real estate and business development across Nigeria."
          image="/images/about-hero.png"
          imageAlt="UTEDECO PROPERTIES – Modern real estate development, luxury homes, commercial buildings, and construction professionals."
          textAlign="left"
        />

        {/* Company Overview */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                  Pioneering Real Estate Excellence Since 2020
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Utedeco Properties has been at the forefront of Nigeria&apos;s real estate transformation for over 6 years. What started as a vision to create premium properties has evolved into a comprehensive real estate and business solutions provider.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  Our journey is marked by delivering exceptional value to clients, building sustainable communities, and setting new standards in construction quality and project management across the nation.
                </p>
                <p className="text-lg text-muted-foreground">
                  Today, with 500+ completed projects and 2000+ satisfied clients, we remain committed to our founding principles of integrity, innovation, and excellence.
                </p>
              </div>
              <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/images/property-management-team.png"
                  alt="Professional property management team inspecting buildings"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="eager"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
                <h3 className="text-3xl font-bold text-primary mb-4">Our Mission</h3>
                <p className="text-lg text-muted-foreground">
                  To deliver exceptional real estate and business solutions that create sustainable wealth and positive impact on communities. We are committed to building properties and partnerships that stand the test of time.
                </p>
              </div>
              <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
                <h3 className="text-3xl font-bold text-primary mb-4">Our Vision</h3>
                <p className="text-lg text-muted-foreground">
                  To be Africa&apos;s most trusted real estate developer and business solutions provider, recognized for innovation, integrity, and transforming communities through premium developments and strategic investments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Core Values</h2>
              <p className="text-lg text-muted-foreground mt-4">Principles that guide everything we do</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {coreValues.map((value, i) => (
                <div
                  key={i}
                  className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-card-foreground mb-2">{value.title}</h4>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <Stats
          title="Our Impact and Growth"
          stats={[
            { value: '6', label: 'Years in Business', suffix: '+' },
            { value: '500', label: 'Projects Delivered', suffix: '+' },
            { value: '2000', label: 'Satisfied Clients', suffix: '+' },
            { value: '100', label: 'Percent Commitment', suffix: '%' },
          ]}
        />

        {/* Timeline */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Journey</h2>
            </div>

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <div key={i} className="flex gap-8">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg">
                      {item.year.substring(2)}
                    </div>
                    {i < timeline.length - 1 && (
                      <div className="w-1 h-24 bg-gradient-to-b from-primary to-secondary mt-4" />
                    )}
                  </div>
                  <div className="pb-8">
                    <h4 className="text-2xl font-bold text-foreground mb-2">{item.title}</h4>
                    <p className="text-lg text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTA
          title="Join Us on This Journey"
          description="Become part of our success story and experience the Utedeco difference."
          buttons={[
            { label: 'Contact Us', href: '/contact', variant: 'primary' },
            { label: 'Explore Projects', href: '/projects', variant: 'secondary' },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

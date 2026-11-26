import { Hero } from '@/components/Hero'
import { ContactForm } from '@/components/ContactForm'
import { CTA } from '@/components/CTA'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'

export const metadata = {
  title: 'Contact Us | Utedeco Properties',
  description:
    'Get in touch with Utedeco Properties. Contact our team for inquiries, consultations, or to schedule a property viewing.',
}

export default function Contact() {
  return (
    <>
      <Navigation />
      <main className="overflow-x-clip">
        {/* Hero Section */}
        <Hero
          title="Let&apos;s Build Together"
          subtitle="Contact Us"
          description="Have questions about our services or properties? Our team of experts is ready to help you navigate your real estate journey and achieve your goals."
          image="/images/family-receiving-keys.png"
          imageAlt="Happy African family receiving house keys from real estate consultant"
        />

        {/* Contact Form Section */}
        <ContactForm />

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  q: 'How can I invest in Utedeco projects?',
                  a: 'We offer flexible investment options including direct property purchases, investment partnerships, and joint ventures. Contact our investment advisory team to discuss the best option for your financial goals.',
                },
                {
                  q: 'What is your payment plan policy?',
                  a: 'We offer flexible payment plans tailored to individual needs, typically ranging from 20% deposit to 12-36 months installment plans. Payment terms vary by project type.',
                },
                {
                  q: 'Do you provide property management services?',
                  a: 'Yes, we offer comprehensive property management services including maintenance, tenant management, financial reporting, and legal compliance for residential and commercial properties.',
                },
                {
                  q: 'Are your projects certified and approved?',
                  a: 'All our projects comply with Nigerian real estate regulations and have necessary approvals from relevant authorities. We maintain highest quality and safety standards.',
                },
                {
                  q: 'What is the timeline for project completion?',
                  a: 'Project timelines vary based on project type and scope. Typically, residential projects take 18-36 months. We ensure timely delivery while maintaining quality standards.',
                },
                {
                  q: 'Can I schedule a site visit or property tour?',
                  a: 'Absolutely! We encourage site visits and property tours. Please contact us to schedule your visit. Our team will provide detailed project information and answer all your questions.',
                },
              ].map((faq, i) => (
                <div key={i} className="bg-card rounded-xl p-8 border border-border">
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">{faq.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <CTA
          title="Ready to Get Started?"
          description="Connect with our team today and let&apos;s explore how we can help you achieve your real estate goals."
          buttons={[
            { label: 'Schedule Consultation', href: '#contact', variant: 'primary' },
            { label: 'View Projects', href: '/projects', variant: 'secondary' },
          ]}
        />
      </main>
      <Footer />
    </>
  )
}

'use client'

import { Hero } from '@/components/Hero'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { AffiliateForm } from '@/components/AffiliateForm'
import {
  DollarSign,
  Users,
  Zap,
  HelpCircle,
  CheckCircle,
  Briefcase,
  TrendingUp,
  MessageSquare,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeUpVariants, containerVariants } from '@/lib/animations'

export default function AffiliateContent() {
  const benefits = [
    {
      icon: <DollarSign className="w-8 h-8 text-secondary" />,
      title: 'Attractive Commission Structure',
      description: 'Earn competitive commissions on every successful referral and transaction.',
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-secondary" />,
      title: 'No Registration Fee',
      description: 'Join for free with no hidden charges or upfront costs.',
    },
    {
      icon: <Zap className="w-8 h-8 text-secondary" />,
      title: 'Flexible Working Opportunities',
      description: 'Work at your own pace and refer clients whenever it suits you.',
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-secondary" />,
      title: 'Marketing Support',
      description: 'Access marketing materials and promotional content to help you succeed.',
    },
    {
      icon: <Users className="w-8 h-8 text-secondary" />,
      title: 'Dedicated Affiliate Assistance',
      description: 'Our team provides ongoing support and guidance throughout your journey.',
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-secondary" />,
      title: 'Fast Commission Payments',
      description: 'Receive payments quickly after transaction completion and approval.',
    },
    {
      icon: <Briefcase className="w-8 h-8 text-secondary" />,
      title: 'Access to Premium Property Listings',
      description: 'Exclusive access to our best properties and investment opportunities.',
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-secondary" />,
      title: 'Long-Term Business Partnership',
      description: 'Build a sustainable business relationship with a trusted brand.',
    },
  ]

  const steps = [
    {
      number: '1',
      title: 'Register as an Affiliate',
      description: 'Complete our simple registration form with your basic information and professional details.',
    },
    {
      number: '2',
      title: 'Receive Your Referral ID',
      description: 'Get your unique referral ID and marketing materials to start promoting.',
    },
    {
      number: '3',
      title: 'Refer Interested Clients',
      description: 'Share your referral link with friends, family, colleagues, and prospects.',
    },
    {
      number: '4',
      title: 'Earn Commissions',
      description: 'Receive commissions after successful client transactions with UTEDECO.',
    },
  ]

  const categories = [
    'Real Estate Agents',
    'Digital Marketers',
    'Entrepreneurs',
    'Property Consultants',
    'Corporate Partners',
    'Business Development Professionals',
    'Students',
    'Anyone interested in real estate referrals',
  ]

  const faqs = [
    {
      question: 'Who can become an affiliate?',
      answer: 'Anyone interested in earning commissions can join our Affiliate Program. Whether you are a real estate professional, digital marketer, entrepreneur, or simply passionate about real estate, we welcome you to join our growing network.',
    },
    {
      question: 'Is registration free?',
      answer: 'Yes, registration is completely free. There are no hidden charges or upfront fees. Simply fill out our registration form and start earning.',
    },
    {
      question: 'How are commissions calculated?',
      answer: 'Commissions are calculated based on the transaction value and the type of service provided. Our team will provide detailed information about commission structures after your registration is approved.',
    },
    {
      question: 'When are commissions paid?',
      answer: 'Commissions are paid after the transaction is completed and approved by our finance team. Payment is transferred to your bank account within 5-7 business days of approval.',
    },
    {
      question: 'Can I refer multiple clients?',
      answer: 'Yes, you can refer as many clients as you want. There is no limit to the number of referrals you can make or commissions you can earn.',
    },
    {
      question: 'Do I receive marketing materials?',
      answer: 'Yes, we provide comprehensive marketing materials including promotional content, images, videos, and social media templates to help you promote our services effectively.',
    },
  ]

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <Hero
        title="Partner With UTEDECO PROPERTIES"
        subtitle="Affiliate Program"
        description="Earn attractive commissions by referring clients for property purchases, land investments, construction projects, and other real estate services. Join our growing network of trusted partners today."
        image="/images/affiliate-hero.png"
        imageAlt="African real estate professionals discussing property investments in modern office"
        buttons={[
          { label: 'Become an Affiliate', href: '#register', variant: 'primary' },
          { label: 'Learn How It Works', href: '#how-it-works', variant: 'secondary' },
        ]}
      />

      {/* Why Join Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2 variants={fadeUpVariants} className="text-4xl md:text-5xl font-bold text-foreground">
              Why Join Our Affiliate Program?
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto"
            >
              Discover the benefits of partnering with Nigeria&apos;s trusted real estate company.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-6"
          >
            {benefits.map((benefit, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariants}
                className="bg-card rounded-xl p-6 border border-border shadow-sm hover:shadow-md transition-all"
              >
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-bold text-card-foreground mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2 variants={fadeUpVariants} className="text-4xl md:text-5xl font-bold text-foreground">
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto"
            >
              Four simple steps to start earning commissions with UTEDECO.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {steps.map((step, i) => (
              <motion.div key={i} variants={fadeUpVariants} className="text-center">
                <div className="inline-block w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who Can Join */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2 variants={fadeUpVariants} className="text-4xl md:text-5xl font-bold text-foreground">
              Who Can Join?
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto"
            >
              Our Affiliate Program is open to professionals and individuals from all backgrounds.
            </motion.p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-6"
          >
            {categories.map((category, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariants}
                className="bg-card rounded-xl p-6 border border-primary border-opacity-20 shadow-sm hover:border-primary hover:border-opacity-100 transition-all"
              >
                <h3 className="text-lg font-bold text-card-foreground flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary" />
                  {category}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Registration Form Section */}
      <section id="register" className="py-16 md:py-24 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2 variants={fadeUpVariants} className="text-4xl md:text-5xl font-bold text-foreground">
              Affiliate Registration Form
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg text-muted-foreground mt-4"
            >
              Join our Affiliate Program today. Complete the form below to get started.
            </motion.p>
          </motion.div>

          <AffiliateForm />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <motion.h2 variants={fadeUpVariants} className="text-4xl md:text-5xl font-bold text-foreground">
              Frequently Asked Questions
            </motion.h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                variants={fadeUpVariants}
                className="bg-card rounded-xl p-6 border border-border shadow-sm"
              >
                <h3 className="text-lg font-bold text-card-foreground mb-3 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-secondary" />
                  {faq.question}
                </h3>
                <p className="text-muted-foreground">{faq.answer}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeUpVariants}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              Start Earning With UTEDECO PROPERTIES
            </motion.h2>
            <motion.p
              variants={fadeUpVariants}
              className="text-lg text-white/90 mb-8 max-w-2xl mx-auto"
            >
              Join our Affiliate Program today and become part of a trusted network helping individuals and businesses invest in quality real estate solutions.
            </motion.p>
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <a
                href="#register"
                className="px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-100 transition-colors"
              >
                Register Now
              </a>
              <a
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-colors"
              >
                Contact Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  )
}

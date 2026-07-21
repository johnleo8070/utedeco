'use client'

import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

export default function PrivacyPolicy() {
  const sections = [
    {
      number: '1',
      title: 'Information We Collect',
      subsections: [
        {
          heading: 'Personal Information',
          content: 'When you contact us, request information, or use our services, we may collect:',
          items: [
            'Full Name',
            'Email Address',
            'Phone Number',
            'Residential or Business Address (where applicable)',
            'Property preferences',
            'Investment interests',
            'Company name (for corporate clients)',
            'Any information you voluntarily provide through forms or email',
          ],
        },
        {
          heading: 'Non-Personal Information',
          content: 'We may automatically collect:',
          items: [
            'IP Address',
            'Browser type',
            'Device information',
            'Operating system',
            'Pages visited',
            'Time spent on our website',
            'Referral source',
            'Cookies and analytics data',
          ],
        },
      ],
    },
    {
      number: '2',
      title: 'How We Use Your Information',
      content:
        'We use your information to respond to enquiries, provide real estate and consultancy services, process property requests, schedule property inspections, send quotations and proposals, improve our website and customer experience, provide customer support, communicate updates regarding our services, send newsletters and marketing communications (where permitted), and comply with legal and regulatory obligations.',
    },
    {
      number: '3',
      title: 'Cookies',
      content:
        'Our website may use cookies and similar technologies to improve website functionality, remember your preferences, analyze website traffic, measure website performance, and improve user experience. You can disable cookies through your browser settings, although some features of the website may not function properly.',
    },
    {
      number: '4',
      title: 'Information Sharing',
      content:
        'UTEDECO PROPERTIES does not sell, rent, or trade your personal information. We may share your information only when necessary with professional consultants, construction partners, licensed surveyors, licensed valuers, legal advisers, financial institutions, technology service providers, and government or regulatory agencies where required by law. All partners are expected to maintain appropriate confidentiality and data protection standards.',
    },
    {
      number: '5',
      title: 'Data Security',
      content:
        'We implement appropriate technical, administrative, and organizational security measures to protect your information against unauthorized access, data loss, misuse, alteration, disclosure, and destruction. While we strive to protect your information, no internet transmission or electronic storage method is completely secure.',
    },
    {
      number: '6',
      title: 'Third-Party Services',
      content:
        'Our website may contain links to third-party websites or integrate third-party services such as Google Maps, social media platforms, payment providers, and analytics services. We are not responsible for the privacy practices of these third-party services. We encourage you to review their privacy policies before providing personal information.',
    },
    {
      number: '7',
      title: 'Your Rights',
      content: 'Depending on applicable law, you may have the right to:',
      items: [
        'Request access to your personal information',
        'Correct inaccurate information',
        'Request deletion of your personal information',
        'Withdraw consent where processing is based on consent',
        'Object to certain processing activities',
        'Request a copy of the personal information we hold about you',
      ],
      footer: 'To exercise these rights, please contact us using the details below.',
    },
    {
      number: '8',
      title: 'Marketing Communications',
      content:
        'If you subscribe to our newsletters or promotional communications, you may opt out at any time by clicking the unsubscribe link in our emails, or contacting us directly.',
    },
    {
      number: '9',
      title: 'Data Retention',
      content:
        'We retain personal information only for as long as necessary to provide our services, meet legal and regulatory obligations, resolve disputes, enforce agreements, and maintain business records. When no longer required, your information will be securely deleted or anonymized.',
    },
    {
      number: '10',
      title: "Children's Privacy",
      content:
        'Our services are intended for adults and businesses. We do not knowingly collect personal information from children under the age required by applicable law without appropriate consent.',
    },
    {
      number: '11',
      title: 'Changes to This Privacy Policy',
      content:
        'We may update this Privacy Policy from time to time to reflect changes in our services, legal requirements, or business practices. Any updates will be posted on this page with a revised effective date.',
    },
    {
      number: '12',
      title: 'Contact Us',
      content:
        'If you have any questions regarding this Privacy Policy or how we handle your personal information, please contact us:',
      contact: true,
    },
  ]

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeInVariants}
              initial="hidden"
              animate="visible"
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Privacy Policy</h1>
              <p className="text-lg text-muted-foreground">
                Effective Date: July 17, 2026
              </p>
              <p className="text-muted-foreground mt-4">
                Your privacy is important to us. This Privacy Policy explains how we collect, use, disclose, and
                protect your personal information.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="prose prose-invert max-w-none space-y-12"
            >
              <p className="text-foreground text-lg">
                By accessing or using our website, you agree to the terms of this Privacy Policy.
              </p>

              {sections.map((section, idx) => (
                <motion.div
                  key={section.number}
                  variants={fadeInVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="space-y-4"
                >
                  <div className="flex gap-4">
                    <div className="text-3xl font-bold text-secondary flex-shrink-0">{section.number}</div>
                    <div className="flex-1">
                      <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{section.title}</h2>

                      {section.subsections ? (
                        <div className="space-y-6">
                          {section.subsections.map((subsection, sidx) => (
                            <div key={sidx} className="space-y-3">
                              <h3 className="text-lg font-semibold text-foreground">{subsection.heading}</h3>
                              <p className="text-muted-foreground">{subsection.content}</p>
                              {subsection.items && (
                                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                                  {subsection.items.map((item, itemidx) => (
                                    <li key={itemidx}>{item}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : section.items ? (
                        <div className="space-y-3">
                          {section.content && <p className="text-muted-foreground mb-4">{section.content}</p>}
                          <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                            {section.items.map((item, itemidx) => (
                              <li key={itemidx}>{item}</li>
                            ))}
                          </ul>
                          {section.footer && <p className="text-muted-foreground mt-4">{section.footer}</p>}
                        </div>
                      ) : section.contact ? (
                        <div className="space-y-4 bg-primary/5 rounded-lg p-6 border border-primary/20">
                          <p className="text-muted-foreground">{section.content}</p>
                          <div className="space-y-3">
                            <div>
                              <p className="font-semibold text-foreground mb-2">UTEDECO PROPERTIES</p>
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">Address:</p>
                              <p className="text-muted-foreground">
                                No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe, Abuja, Nigeria
                              </p>
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">Phone:</p>
                              <a
                                href="tel:+2347031045001"
                                className="text-secondary hover:text-yellow-300 transition-colors"
                              >
                                07031045001
                              </a>
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">Email:</p>
                              <a
                                href="mailto:utedecoproperties@gmail.com"
                                className="text-secondary hover:text-yellow-300 transition-colors break-all"
                              >
                                utedecoproperties@gmail.com
                              </a>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}

              <motion.div
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="bg-primary/5 rounded-lg p-6 border border-primary/20 mt-12"
              >
                <p className="text-foreground font-semibold mb-2">Commitment to Privacy</p>
                <p className="text-muted-foreground">
                  We are committed to protecting your privacy and handling your information responsibly, transparently,
                  and in accordance with applicable laws.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'
import { fadeUpVariants } from '@/lib/animations'

export default function TermsPage() {
  return (
    <>
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary to-primary/80 text-white pt-32 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              <h1 className="text-5xl md:text-6xl font-bold">Terms of Service</h1>
              <p className="text-xl text-primary-foreground/90">
                Last Updated: July 17, 2026
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="prose prose-invert max-w-none space-y-8"
            >
              {/* Introduction */}
              <div className="mb-8 p-6 bg-card rounded-xl border border-border">
                <p className="text-lg text-foreground/90 leading-relaxed">
                  Welcome to <span className="font-bold text-primary">UTEDECO PROPERTIES</span>. These Terms of Service ("Terms") govern your access to and use of our website, products, and services. By accessing or using our website, you agree to be bound by these Terms. If you do not agree, please discontinue use of the website.
                </p>
              </div>

              {/* Section 1 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    1
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">About UTEDECO PROPERTIES</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        UTEDECO PROPERTIES is a Nigerian company providing professional services in real estate, property development, construction, investment advisory, business consultancy, and related services.
                      </p>
                      <p>
                        Our website is designed to provide information about our company, showcase our services, and enable prospective clients to contact us regarding their real estate and business needs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    2
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Acceptance of Terms</h2>
                    <div className="space-y-2 text-muted-foreground">
                      <p>By using this website, you confirm that you:</p>
                      <ul className="list-disc list-inside space-y-2 ml-2">
                        <li>Are at least 18 years of age or have the legal authority to enter into agreements.</li>
                        <li>Will use this website only for lawful purposes.</li>
                        <li>Agree to comply with all applicable laws and regulations.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    3
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Our Services</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>UTEDECO PROPERTIES offers services including, but not limited to:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2 grid grid-cols-1 md:grid-cols-2 gap-2">
                        <li>Real Estate Sales and Marketing</li>
                        <li>Property Development</li>
                        <li>Land Acquisition and Brokerage</li>
                        <li>Property Investment Advisory</li>
                        <li>Estate Development</li>
                        <li>Property Management</li>
                        <li>Building Construction</li>
                        <li>Renovation and Remodeling</li>
                        <li>Project Management</li>
                        <li>Facility Management</li>
                        <li>Real Estate Consultancy</li>
                        <li>Architectural and Building Design</li>
                        <li>Civil and Infrastructure Development</li>
                        <li>General Contracts</li>
                        <li>Procurement and Supply Services</li>
                        <li>Business Development and Consultancy</li>
                        <li>Agricultural Real Estate Projects</li>
                        <li>Joint Venture Property Development</li>
                        <li>Corporate and Institutional Real Estate Solutions</li>
                        <li>Investment Portfolio Management</li>
                      </ul>
                      <p className="pt-2">
                        The availability of specific services may vary depending on project requirements, location, applicable regulations, and business capacity.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 4 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    4
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Website Use</h2>
                    <div className="space-y-2 text-muted-foreground">
                      <p>You agree to use this website responsibly and not to:</p>
                      <ul className="list-disc list-inside space-y-2 ml-2">
                        <li>Violate any applicable law or regulation.</li>
                        <li>Attempt unauthorized access to our systems or networks.</li>
                        <li>Upload malicious software or harmful code.</li>
                        <li>Interfere with the operation or security of the website.</li>
                        <li>Copy, reproduce, or distribute website content without prior written permission.</li>
                        <li>Use the website for fraudulent or misleading purposes.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 5 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    5
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Property Listings and Information</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        Information presented on this website, including property descriptions, pricing, availability, images, renderings, floor plans, and specifications, is provided for general informational purposes.
                      </p>
                      <p>
                        While we strive to keep information accurate and current, availability, pricing, features, and specifications may change without prior notice. Displaying a property or service on this website does not constitute a binding offer or guarantee of availability.
                      </p>
                      <p>
                        We recommend that prospective clients contact UTEDECO PROPERTIES directly to confirm current details before making any purchasing or investment decisions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 6 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    6
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Investment Disclaimer</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        Real estate and investment opportunities involve varying levels of risk. Information provided on this website should not be considered financial, legal, tax, or investment advice.
                      </p>
                      <p>
                        Clients are encouraged to seek independent professional advice before making investment decisions.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 7 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    7
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Intellectual Property</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>All content on this website, including but not limited to:</p>
                      <ul className="list-disc list-inside space-y-1 ml-2 grid grid-cols-2 gap-2">
                        <li>Text</li>
                        <li>Logos</li>
                        <li>Images</li>
                        <li>Graphics</li>
                        <li>Icons</li>
                        <li>Videos</li>
                        <li>Designs</li>
                        <li>Layouts</li>
                        <li>Documents</li>
                        <li>Branding</li>
                        <li>Software</li>
                      </ul>
                      <p className="pt-2">
                        is owned by or licensed to UTEDECO PROPERTIES and is protected under applicable intellectual property laws.
                      </p>
                      <p>
                        You may not copy, modify, publish, distribute, reproduce, or exploit any website content without prior written consent.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 8 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    8
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">User Submissions</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        Any information submitted through contact forms, enquiries, or other communication channels must be accurate and truthful.
                      </p>
                      <p>
                        By submitting information, you grant UTEDECO PROPERTIES permission to use that information for responding to your enquiry, providing requested services, and maintaining business records in accordance with our Privacy Policy.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 9 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    9
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Third-Party Links</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        Our website may contain links to third-party websites or services for your convenience.
                      </p>
                      <p>
                        UTEDECO PROPERTIES does not control or endorse third-party websites and is not responsible for their content, policies, security, or practices. Your use of third-party websites is at your own risk.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 10 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    10
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Limitation of Liability</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        To the fullest extent permitted by applicable law, UTEDECO PROPERTIES shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from or related to:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-2">
                        <li>Use or inability to use the website.</li>
                        <li>Errors or omissions in website content.</li>
                        <li>Delays or interruptions in website availability.</li>
                        <li>Unauthorized access to user information.</li>
                        <li>Reliance on information provided on the website.</li>
                      </ul>
                      <p className="pt-2">
                        Nothing in these Terms limits liability where such limitation is prohibited by applicable law.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 11 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    11
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Indemnification</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        You agree to indemnify and hold harmless UTEDECO PROPERTIES, its directors, employees, partners, contractors, and affiliates from any claims, damages, losses, liabilities, costs, or expenses arising from:
                      </p>
                      <ul className="list-disc list-inside space-y-2 ml-2">
                        <li>Your use of the website.</li>
                        <li>Your violation of these Terms.</li>
                        <li>Your infringement of any third-party rights.</li>
                        <li>Any unlawful or fraudulent activity conducted through your use of the website.</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 12 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    12
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Privacy</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        Your use of this website is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 13 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    13
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Changes to These Terms</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        UTEDECO PROPERTIES reserves the right to update or modify these Terms of Service at any time.
                      </p>
                      <p>
                        Changes become effective immediately upon publication on this website unless otherwise stated. Continued use of the website after changes are posted constitutes acceptance of the updated Terms.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 14 */}
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    14
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-3">Governing Law</h2>
                    <div className="space-y-3 text-muted-foreground">
                      <p>
                        These Terms shall be governed by and interpreted in accordance with the laws of the Federal Republic of Nigeria.
                      </p>
                      <p>
                        Any disputes arising from these Terms or the use of this website shall be subject to the jurisdiction of the competent courts in Nigeria.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 15 - Contact Information */}
              <div className="space-y-4 border-t border-border pt-8">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-secondary text-primary font-bold flex items-center justify-center flex-shrink-0 mt-1">
                    15
                  </div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Contact Information</h2>
                    <div className="space-y-4 text-muted-foreground">
                      <p>
                        If you have any questions regarding these Terms of Service or our services, please contact us:
                      </p>
                      <div className="bg-card p-6 rounded-lg border border-border space-y-3">
                        <div>
                          <h3 className="font-semibold text-foreground mb-1">UTEDECO PROPERTIES</h3>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground mb-1">Address:</p>
                          <p>No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe, Abuja, Nigeria</p>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground mb-1">Phone:</p>
                          <a href="tel:+2347031045001" className="text-secondary hover:text-secondary/80 transition-colors">
                            07031045001
                          </a>
                        </div>
                        <div>
                          <p className="font-semibold text-foreground mb-1">Email:</p>
                          <a href="mailto:utedecoproperties@gmail.com" className="text-secondary hover:text-secondary/80 transition-colors">
                            utedecoproperties@gmail.com
                          </a>
                        </div>
                      </div>
                      <p className="pt-4 text-base">
                        We appreciate your trust in UTEDECO PROPERTIES and look forward to helping you achieve your real estate and investment goals with professionalism, integrity, and excellence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

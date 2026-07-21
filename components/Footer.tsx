'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Globe } from 'lucide-react'
import { fadeUpVariants, containerVariants } from '@/lib/animations'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { label: 'Home', href: '/' },
        { label: 'About Us', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Projects', href: '/projects' },
        { label: 'Affiliate Program', href: '/affiliate' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Real Estate Sales', href: '/services' },
        { label: 'Property Development', href: '/services' },
        { label: 'Construction', href: '/services' },
        { label: 'Investment Advisory', href: '/services' },
        { label: 'Property Management', href: '/services' },
      ],
    },
    {
      title: 'Contact Info',
      content: (
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-sm">No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe, Abuja, Nigeria</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
            <a href="tel:+2347031045001" className="hover:text-primary transition-colors">
              07031045001
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
            <a href="mailto:utedecoproperties@gmail.com" className="hover:text-primary transition-colors">
              utedecoproperties@gmail.com
            </a>
          </div>
        </div>
      ),
    },
  ]

  const socialLinks = [
    { icon: Globe, href: 'https://utedeco.com', label: 'Website' },
    { icon: Mail, href: 'mailto:utedecoproperties@gmail.com', label: 'Email' },
    { icon: Phone, href: 'tel:+2347031045001', label: 'Phone' },
  ]

  return (
    <footer className="bg-[#111111] text-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mb-12"
        >
          {/* Brand Section */}
          <motion.div variants={fadeUpVariants} custom={0}>
            <div className="mb-4">
              <Image
                src="/images/utedeco-logo.png"
                alt="UTEDECO Properties"
                height={80}
                width={140}
                className="h-20 w-auto object-contain"
              />
            </div>
            <p className="text-gray-300 text-sm mb-6">
              Building Value. Creating Opportunities. Developing Communities.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary hover:text-charcoal transition-colors"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIdx) => (
            <motion.div key={section.title} variants={fadeUpVariants} custom={sectionIdx + 1}>
              <h3 className="text-lg font-semibold mb-4 text-secondary">{section.title}</h3>
              {section.links ? (
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-gray-300 hover:text-secondary transition-colors text-sm"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-gray-300 text-sm">{section.content}</div>
              )}
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Section */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 mb-8"
        >
          <div className="max-w-md">
            <h3 className="text-lg font-semibold mb-3">Subscribe to Updates</h3>
            <p className="text-gray-300 text-sm mb-4">
              Get the latest news and opportunities from Utedeco Properties.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg bg-gray-900 text-white placeholder-gray-500 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-secondary"
              />
              <button className="px-6 py-2 bg-secondary text-charcoal font-medium rounded-lg hover:bg-yellow-400 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Footer */}
        <motion.div
          variants={fadeUpVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <p>&copy; {currentYear} Utedeco Properties. All rights reserved.</p>
            <span className="hidden md:inline text-gray-600">|</span>
            <p>
              Developed by{' '}
              <a
                href="https://gstatmobile.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-secondary hover:text-yellow-300 transition-colors font-medium"
              >
                GSTAT MOBILE SOLUTIONS
              </a>
            </p>
          </div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-secondary transition-colors">
              Terms of Service
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

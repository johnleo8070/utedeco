export interface NavItem {
  label: string
  href: string
}

const resolvedSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'https://www.utedeco.com.ng'
).replace(/\/$/, '')

export const SITE_CONFIG = {
  name: 'Utedeco Global',
  shortBrand: 'Utedeco Global',
  corporateEntity: 'Utedeco Global',
  operatingBrand: 'Utedeco Global',
  commercialBrand: 'Utedeco Global (UTEDECO GLOBAL LIMITED)',
  legalName: 'UTEDECO GLOBAL LIMITED',
  tagline: 'Building Assets. Creating Opportunities. Transforming Communities.',
  description:
    'Utedeco Global (UTEDECO GLOBAL LIMITED): Nigerian real estate development, property investment, construction management, and strategic partnerships from Abuja.',
  url: resolvedSiteUrl,
  logo: {
    src: '/images/utedeco-logo.png',
    alt: 'Utedeco Global logo',
    width: 200,
    height: 136,
  },
  mark: {
    src: '/images/utedeco-mark.png',
    alt: 'Utedeco Global emblem',
    width: 40,
    height: 40,
  },
  leadership: {
    ceoName: 'Anthony A. Uwukhor',
    ceoTitle: 'Chief Executive Officer',
    organization: 'Utedeco Global',
  },
  contact: {
    address: 'No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe, Abuja, FCT, Nigeria',
    city: 'Abuja',
    country: 'Nigeria',
    countryCode: 'NG',
    phoneDisplay: '07031045001',
    phoneE164: '+2347031045001',
    whatsappUrl: 'https://wa.me/2347031045001',
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'utedecoproperties@gmail.com',
    recommendedDomainEmail: 'info@utedeco.com.ng',
    mapSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+52+42+Road+Neighbourhood+B+FHA+Estate+Lugbe+Abuja+Nigeria',
  },
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Projects', href: '/projects' },
    { label: 'Properties', href: '/properties' },
    { label: 'Investors', href: '/investments' },
    { label: 'Partnerships', href: '/partnerships' },
    { label: 'Networking', href: '/networking' },
    { label: 'Insights', href: '/blog' },
  ] as NavItem[],
  enquiryCategories: [
    { value: 'property-purchase', label: 'Property Purchase & Sales' },
    { value: 'property-development', label: 'Real Estate Development' },
    { value: 'investment-advisory', label: 'Property Investment & Advisory' },
    { value: 'construction', label: 'Construction & Project Management' },
    { value: 'partnership', label: 'Joint Ventures & Strategic Partnerships' },
    { value: 'property-management', label: 'Property & Asset Management' },
    { value: 'business-consultancy', label: 'Real Estate Marketing & Consultancy' },
    { value: 'consultation-booking', label: 'Schedule Executive Consultation' },
    { value: 'general', label: 'General Enquiry' },
  ],
} as const

export type EnquiryCategoryValue = (typeof SITE_CONFIG.enquiryCategories)[number]['value']

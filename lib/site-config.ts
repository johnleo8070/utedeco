export interface NavItem {
  label: string
  href: string
}

export const SITE_CONFIG = {
  name: 'UTEDECO Properties',
  legalName: 'UTEDECO PROPERTIES',
  tagline: 'Real Estate, Property Development & Construction Solutions',
  description:
    'UTEDECO Properties is a Nigerian real estate and property development company delivering residential, commercial, construction, investment advisory, property management, and consultancy services from Abuja.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://utedecoproperties.com').replace(/\/$/, ''),
  logo: {
    src: '/images/utedeco-logo.png',
    alt: 'UTEDECO Properties logo',
    width: 180,
    height: 54,
  },
  contact: {
    address: 'No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe, Abuja, Nigeria',
    city: 'Abuja',
    country: 'Nigeria',
    countryCode: 'NG',
    phoneDisplay: '07031045001',
    phoneE164: '+2347031045001',
    whatsappUrl: 'https://wa.me/2347031045001',
    email: 'utedecoproperties@gmail.com',
    mapSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+52+42+Road+Neighbourhood+B+FHA+Estate+Lugbe+Abuja+Nigeria',
  },
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Properties', href: '/properties' },
    { label: 'Projects', href: '/projects' },
    { label: 'Partnerships', href: '/partnerships' },
    { label: 'Insights', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ] as NavItem[],
  enquiryCategories: [
    { value: 'property-purchase', label: 'Property Purchase' },
    { value: 'property-development', label: 'Property Development' },
    { value: 'construction', label: 'Construction' },
    { value: 'property-management', label: 'Property Management' },
    { value: 'investment-advisory', label: 'Investment Advisory' },
    { value: 'business-consultancy', label: 'Business Consultancy' },
    { value: 'interior-exterior-design', label: 'Interior & Exterior Design' },
    { value: 'partnership', label: 'Partnership Enquiry' },
    { value: 'general', label: 'General Enquiry' },
  ],
} as const

export type EnquiryCategoryValue = (typeof SITE_CONFIG.enquiryCategories)[number]['value']

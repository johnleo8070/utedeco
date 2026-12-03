import type { Metadata } from 'next'
import { SITE_CONFIG } from './site-config'

export function buildCanonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return normalized === '/' ? SITE_CONFIG.url : `${SITE_CONFIG.url}${normalized}`
}

interface BuildMetadataOptions {
  title: string
  description: string
  path: string
  keywords?: string[]
  type?: 'website' | 'article'
  image?: string
  noIndex?: boolean
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  type = 'website',
  image = '/og-image.png',
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonical = buildCanonicalUrl(path)
  const imageUrl = image.startsWith('http') ? image : `${SITE_CONFIG.url}${image}`

  const resolvedTitle = title.toLowerCase().includes('utedeco')
    ? title
    : `${title} | ${SITE_CONFIG.name}`

  return {
    title: { absolute: resolvedTitle },
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      title: resolvedTitle,
      description,
      url: canonical,
      siteName: SITE_CONFIG.name,
      locale: 'en_NG',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${resolvedTitle} — ${SITE_CONFIG.name}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: resolvedTitle,
      description,
      images: [imageUrl],
    },
  }
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'RealEstateAgent', 'LocalBusiness'],
    '@id': `${SITE_CONFIG.url}/#organization`,
    name: SITE_CONFIG.name,
    alternateName: ['UTEDECO GLOBAL LIMITED', 'UTEDECO Properties'],
    legalName: SITE_CONFIG.legalName,
    slogan: SITE_CONFIG.tagline,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}${SITE_CONFIG.logo.src}`,
    image: `${SITE_CONFIG.url}/og-image.png`,
    description: SITE_CONFIG.description,
    telephone: SITE_CONFIG.contact.phoneE164,
    email: SITE_CONFIG.contact.email,
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.leadership.ceoName,
      jobTitle: SITE_CONFIG.leadership.ceoTitle,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 52, Along 42 Road, Neighbourhood B, FHA Estate, Lugbe',
      addressLocality: 'Abuja',
      addressRegion: 'FCT',
      addressCountry: 'NG',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Nigeria',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE_CONFIG.contact.phoneE164,
        contactType: 'investor relations and advisory',
        email: SITE_CONFIG.contact.email,
        areaServed: ['NG', 'GB', 'US', 'EU'],
        availableLanguage: 'English',
      },
    ],
  }
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
  }
}

export function getWebPageSchema({
  title,
  description,
  path,
}: {
  title: string
  description: string
  path: string
}) {
  const url = buildCanonicalUrl(path)
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`,
    },
    about: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
  }
}

export function getBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  }
}

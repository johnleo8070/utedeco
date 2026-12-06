import { NextResponse } from 'next/server'
import { SITE_CONFIG } from '@/lib/site-config'
import { SERVICES } from '@/lib/data/services'
import { getApprovedProperties } from '@/lib/data/properties'
import { COMPANY_GALLERY, getPublishedProjects } from '@/lib/data/projects'
import { getPublishedArticles } from '@/lib/data/blog'

export async function GET() {
  const baseUrl = SITE_CONFIG.url.replace(/\/+$/, '')

  const servicesList = SERVICES.map(
    (s) =>
      `- [${s.title}](${baseUrl}/services/${s.slug}): ${s.summary}${
        s.pendingConfirmation ? ' (Scope pending final management confirmation.)' : ''
      }`
  ).join('\n')

  const projectsList = getPublishedProjects()
    .map(
      (p) =>
        `- **${p.title}** (${p.category} — ${p.status}, ${p.location}): ${p.summary}`
    )
    .join('\n')

  const galleryHighlights = COMPANY_GALLERY.map(
    (item) => `- ${item.title} (${item.category}, ${item.location}): ${item.involvement}`
  ).join('\n')

  const propertiesList = getApprovedProperties()
    .map(
      (p) =>
        `- [${p.title}](${baseUrl}/properties/${p.slug}) (${p.propertyType} | ${p.transactionType} | ${p.location}, ${p.city}): ${p.summary}`
    )
    .join('\n')

  const articlesList = getPublishedArticles()
    .map(
      (a) =>
        `- [${a.title}](${baseUrl}/blog/${a.slug}) [${a.category}]: ${a.excerpt}`
    )
    .join('\n')

  const content = `# Utedeco Global (UTEDECO GLOBAL LIMITED)

> Building Assets. Creating Opportunities. Transforming Communities. Utedeco Global (registered corporate entity UTEDECO GLOBAL LIMITED) is a Nigerian real estate development, investment, and business solutions company headquartered in Abuja, Federal Capital Territory, Nigeria.

## Verified Leadership & Contact Information
- Chief Executive Officer: ${SITE_CONFIG.leadership.ceoName}
- Corporate Entity: ${SITE_CONFIG.legalName} (operating as ${SITE_CONFIG.name})
- Office Address: ${SITE_CONFIG.contact.address}
- Phone / WhatsApp: ${SITE_CONFIG.contact.phoneDisplay} (${SITE_CONFIG.contact.phoneE164})
- Email: ${SITE_CONFIG.contact.email}
- Sitemap: ${baseUrl}/sitemap.xml

## Primary Pages
- Home: ${baseUrl}
- About Us, Leadership & Governance: ${baseUrl}/about
- Business Areas / Services: ${baseUrl}/services
- Investor Relations & Opportunities: ${baseUrl}/investments
- Verified Properties Directory: ${baseUrl}/properties
- Projects Portfolio: ${baseUrl}/projects
- List Your Property: ${baseUrl}/list-your-property
- Strategic Partnerships: ${baseUrl}/partnerships
- Utedeco Business Network: ${baseUrl}/networking
- Affiliate Program: ${baseUrl}/affiliate
- Insights & Market Guides: ${baseUrl}/blog
- Contact & Office Desk: ${baseUrl}/contact
- Privacy Policy: ${baseUrl}/privacy
- Terms of Service: ${baseUrl}/terms

## Business Areas & Advisory Services (${SERVICES.length})
${servicesList}

## Verified Projects & Field Initiatives
${projectsList}

### Portfolio Visual Documentation (${COMPANY_GALLERY.length} Field & Advisory Records)
${galleryHighlights}

## Verified Properties Directory (${getApprovedProperties().length} Listings Across 5 Categories)
${propertiesList}

## Published Insights & Market Research (${getPublishedArticles().length} Articles)
${articlesList}
`

  return new NextResponse(content, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}

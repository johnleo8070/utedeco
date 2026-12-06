import { NextResponse } from 'next/server'
import { SITE_CONFIG } from '@/lib/site-config'
import { SERVICES } from '@/lib/data/services'
import { getPublishedArticles } from '@/lib/data/blog'

export async function GET() {
  const servicesList = SERVICES.map(
    (s) =>
      `- [${s.title}](${SITE_CONFIG.url}/services/${s.slug}): ${s.summary}${
        s.pendingConfirmation ? ' (Scope pending final management confirmation.)' : ''
      }`
  ).join('\n')

  const articlesList = getPublishedArticles()
    .map((a) => `- [${a.title}](${SITE_CONFIG.url}/blog/${a.slug}): ${a.excerpt}`)
    .join('\n')

  const content = `# Utedeco Global (UTEDECO GLOBAL LIMITED)

> Building Assets. Creating Opportunities. Transforming Communities. Utedeco Global (registered corporate entity UTEDECO GLOBAL LIMITED) is a Nigerian real estate development, investment, and business solutions company headquartered in Abuja, Federal Capital Territory, Nigeria.

## Verified Leadership & Contact Information
- Chief Executive Officer: ${SITE_CONFIG.leadership.ceoName}
- Office Address: ${SITE_CONFIG.contact.address}
- Phone / WhatsApp: ${SITE_CONFIG.contact.phoneDisplay} (${SITE_CONFIG.contact.phoneE164})
- Email: ${SITE_CONFIG.contact.email}

## Featured Project
- Signature Gardens, Kuje, Abuja (in partnership with Jiba Construction Limited): Residential and commercial estate development initiative.

## Primary Pages
- Home: ${SITE_CONFIG.url}
- About Us, Leadership & Governance: ${SITE_CONFIG.url}/about
- Business Areas / Services: ${SITE_CONFIG.url}/services
- Investor Relations & Opportunities: ${SITE_CONFIG.url}/investments
- Properties: ${SITE_CONFIG.url}/properties
- Projects Portfolio: ${SITE_CONFIG.url}/projects
- List Your Property: ${SITE_CONFIG.url}/list-your-property
- Strategic Partnerships: ${SITE_CONFIG.url}/partnerships
- Utedeco Business Network: ${SITE_CONFIG.url}/networking
- Insights / Blog: ${SITE_CONFIG.url}/blog
- Contact: ${SITE_CONFIG.url}/contact

## Business Areas
${servicesList}

## Published Insights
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

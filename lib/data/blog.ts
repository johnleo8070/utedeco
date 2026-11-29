export const BLOG_CATEGORIES = [
  'All Articles',
  'Real Estate Market Insights',
  'Property Investment Guides',
  'Construction and Development Tips',
  'Interior and Exterior Design',
  'Nigerian Property Buying Advice',
  'Business and Commercial Real Estate',
  'Company News and Announcements',
] as const

export type BlogCategory = Exclude<(typeof BLOG_CATEGORIES)[number], 'All Articles'>

export interface BlogSection {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface BlogArticle {
  slug: string
  title: string
  category: BlogCategory
  publishedAt: string
  readTime: string
  excerpt: string
  author: string
  coverImage: string
  coverImageAlt: string
  coverIsIllustrative: boolean
  published: boolean
  relatedServiceSlugs: string[]
  sections: BlogSection[]
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'due-diligence-checklist-before-buying-property-in-abuja',
    title: 'Practical Due Diligence Checklist Before Acquiring Property in Abuja',
    category: 'Nigerian Property Buying Advice',
    publishedAt: 'July 2026',
    readTime: '5 min read',
    excerpt:
      'Key physical, documentation, and professional verification steps every buyer should organize before committing capital to land or residential property.',
    author: 'UTEDECO Editorial Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0006_0b39c4f9.jpg',
    coverImageAlt: 'On-site land measurement and terrain verification with grading equipment',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['real-estate-sales', 'investment-advisory'],
    sections: [
      {
        id: 'physical-site-inspection',
        heading: '1. Conduct Thorough Physical Site Inspection',
        paragraphs: [
          'Every property evaluation begins on the ground. Beyond marketing photographs, prospective buyers should inspect road access, drainage patterns, neighbourhood utilities, and boundary markers in person—or through an appointed representative.',
          'Observe surrounding developments during different times of the day to assess traffic flow, security presence, and ongoing infrastructure works.',
        ],
        bullets: [
          'Confirm physical access roads and proximity to essential amenities',
          'Check topography, water drainage, and visible boundary beacons',
          'Verify whether adjacent plots show signs of active development or disputes',
        ],
      },
      {
        id: 'independent-title-and-survey-verification',
        heading: '2. Engage Independent Legal and Survey Professionals',
        paragraphs: [
          'Property documentation should always be reviewed by an independent legal practitioner and a registered surveyor rather than relying solely on verbal assurances.',
          'Confirming the chain of ownership, allocation records, and exact survey coordinates at the relevant land registry helps identify encumbrances before funds are committed.',
        ],
        bullets: [
          'Instruct a qualified property lawyer to conduct official registry searches',
          'Engage a registered surveyor to chart coordinates and verify land status',
          'Ensure seller identity and authority to convey match official records',
        ],
      },
      {
        id: 'total-acquisition-budgeting',
        heading: '3. Budget Beyond the Headline Purchase Price',
        paragraphs: [
          'Sound property acquisition planning accounts for associated closing costs—including legal fees, survey verification, statutory documentation charges, and immediate maintenance or fit-out requirements.',
          'Establishing a complete budget upfront helps buyers avoid mid-transaction liquidity pressure and supports smoother closing timelines.',
        ],
      },
    ],
  },
  {
    slug: 'planning-residential-construction-for-long-term-durability',
    title: 'Planning Residential Construction for Structural Durability and Cost Control',
    category: 'Construction and Development Tips',
    publishedAt: 'July 2026',
    readTime: '6 min read',
    excerpt:
      'How early geotechnical review, realistic bill-of-quantities planning, and milestone supervision prevent costly rework during residential building projects.',
    author: 'UTEDECO Editorial Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0023_ca8fc13f.jpg',
    coverImageAlt: 'Multi-storey residential building structural shell and scaffolding during active construction',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['construction', 'property-development'],
    sections: [
      {
        id: 'start-with-complete-drawings',
        heading: '1. Finalize Architectural and Structural Drawings Before Mobilizing',
        paragraphs: [
          'Mid-construction design changes are one of the most common drivers of budget overruns and schedule delays. Completing architectural, structural, electrical, and mechanical drawings before breaking ground provides clarity across every trade on site.',
        ],
        bullets: [
          'Align spatial layout with real household or tenant workflows early',
          'Verify soil and foundation requirements for the specific plot',
          'Ensure plumbing and electrical routing are coordinated before concrete works',
        ],
      },
      {
        id: 'stage-based-supervision',
        heading: '2. Enforce Stage-by-Stage Supervision and Material Verification',
        paragraphs: [
          'Quality in building construction is established at hidden stages—excavation depth, reinforcement placement, concrete curing, waterproofing, and pipe pressure testing—long before exterior paint is applied.',
          'Consistent technical oversight protects structural safety and reduces long-term maintenance expenses.',
        ],
      },
      {
        id: 'climate-aware-materials',
        heading: '3. Select Finishes Built for Local Climate Conditions',
        paragraphs: [
          'Exterior paints, roof flashings, window seals, and drainage slopes must withstand heavy seasonal rain and intense sun exposure. Specifying durable materials upfront consistently lowers lifecycle upkeep costs.',
        ],
      },
    ],
  },
  {
    slug: 'why-preventive-property-management-protects-asset-value',
    title: 'Why Preventive Property Management Protects Long-Term Real Estate Value',
    category: 'Property Investment Guides',
    publishedAt: 'July 2026',
    readTime: '4 min read',
    excerpt:
      'Structured inspections, responsive maintenance, and clear tenant protocols safeguard building lifespan and preserve occupancy appeal.',
    author: 'UTEDECO Editorial Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0014_ac599d08.jpg',
    coverImageAlt: 'Completed contemporary residential building with paved driveway and perimeter gate',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['property-management', 'interior-design'],
    sections: [
      {
        id: 'cost-of-deferred-maintenance',
        heading: '1. Addressing Minor Defects Before They Become Structural Repairs',
        paragraphs: [
          'A minor roof leak, blocked stormwater drain, or failing plumbing joint rarely stays minor. Left unaddressed over a single rainy season, small defects can damage ceilings, wall finishes, and electrical conduits.',
          'Scheduled preventive inspections identify wear early when remediation remains straightforward and affordable.',
        ],
      },
      {
        id: 'transparent-tenant-coordination',
        heading: '2. Clear Communication Between Owners and Occupants',
        paragraphs: [
          'Professional property management establishes documented move-in condition records, clear service guidelines, and reliable repair response channels. Both property owners and tenants benefit from predictable expectations.',
        ],
        bullets: [
          'Document baseline building condition prior to occupancy',
          'Maintain scheduled servicing for generators, boreholes, and HVAC systems',
          'Provide periodic written condition summaries for absentee or diaspora owners',
        ],
      },
    ],
  },
]

export function getPublishedArticles(): BlogArticle[] {
  return BLOG_ARTICLES.filter((article) => article.published)
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.published && article.slug === slug)
}

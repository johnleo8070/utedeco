export const BLOG_CATEGORIES = [
  'All Articles',
  'Real Estate Market Insights',
  'Property Investment Guides',
  'Construction and Development Tips',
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
  coverObjectTop?: boolean
  published: boolean
  relatedServiceSlugs: string[]
  sections: BlogSection[]
}

export const BLOG_ARTICLES: BlogArticle[] = [
  // =========================================================================
  // 1. REAL ESTATE MARKET INSIGHTS (4 articles, 4 distinct images)
  // =========================================================================
  {
    slug: 'abuja-urban-growth-corridors-infrastructure-demand',
    title: 'How Abuja Infrastructure Expansion Is Reshaping Emerging Residential Corridors',
    category: 'Real Estate Market Insights',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Examining how road connectivity along Kuje, Lugbe, and Airport corridors drives practical housing demand and organized estate planning.',
    author: 'Utedeco Global Research Desk',
    coverImage: '/images/editorial/hero-utedeco-vision-desktop.webp',
    coverImageAlt: 'Architectural vision of modern urban African boulevards and residential skyline',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['property-development', 'investment-advisory'],
    sections: [
      {
        id: 'corridor-accessibility',
        heading: '1. Road Connectivity Shapes Daily Occupancy',
        paragraphs: [
          'Across the Federal Capital Territory, commuter corridors linking Airport Road, Lugbe, and Kuje continue to attract working households and service businesses seeking spacious homes without central-district congestion.',
          'Reliable arterial road links shorten transit times and turn outer districts into vibrant, self-sustaining neighbourhoods.',
        ],
      },
      {
        id: 'structured-estate-appeal',
        heading: '2. Why Organized Estate Layouts Outperform Informal Plots',
        paragraphs: [
          'Buyers increasingly prioritize developments with mapped internal road widths, clear drainage slopes, and documented boundary allocations rather than ad-hoc parcel sales.',
        ],
      },
    ],
  },
  {
    slug: 'evaluating-neighborhood-liveability-before-committing-capital',
    title: 'Evaluating Neighbourhood Liveability and Utility Readiness in Developing Districts',
    category: 'Real Estate Market Insights',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Why water, access grading, security perimeters, and community layout determine long-term property desirability.',
    author: 'Utedeco Global Research Desk',
    coverImage: '/images/editorial/vision-community-impact-desktop.webp',
    coverImageAlt: 'Planned Nigerian residential neighbourhood featuring paved streets and green spaces',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['property-development', 'property-management'],
    sections: [
      {
        id: 'utility-readiness',
        heading: '1. Infrastructure Precedes Appreciation',
        paragraphs: [
          'Enduring property value follows real usability. Estates with graded roads, stormwater control, and reliable utility planning hold stronger tenant retention and resale demand.',
        ],
      },
    ],
  },
  {
    slug: 'diaspora-housing-demand-and-verifiable-market-standards',
    title: 'What Diaspora Buyers Prioritize Most in Nigerian Real Estate Today',
    category: 'Real Estate Market Insights',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Transparency, visual progress updates, independent title searches, and structured management now outweigh flashy promotional promises.',
    author: 'Utedeco Global Research Desk',
    coverImage: '/images/editorial/networking-global-virtual-desktop.webp',
    coverImageAlt: 'Nigerian and international executives reviewing development masterplans via video conference',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['real-estate-sales', 'investment-advisory'],
    sections: [
      {
        id: 'transparency-for-remote-buyers',
        heading: '1. Verifiable Progress Reporting Over Speculation',
        paragraphs: [
          'Overseas Nigerians investing back home increasingly insist on dated photographic site evidence, independent Nigerian legal counsel searches, and accountable office support in Abuja.',
        ],
      },
    ],
  },
  {
    slug: 'residential-vs-mixed-use-demand-patterns-fct',
    title: 'Shifting Demand Between Standalone Family Homes and Mixed-Use Clusters',
    category: 'Real Estate Market Insights',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Comparing owner-occupier appetite for detached duplexes against convenience-driven commercial and apartment developments.',
    author: 'Utedeco Global Research Desk',
    coverImage: '/assets/aistudio/IMG-20261129-WA0022_747d60ca.jpg',
    coverImageAlt: 'Completed white contemporary detached residence with glass balcony',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['real-estate-sales', 'property-development'],
    sections: [
      {
        id: 'balanced-demand',
        heading: '1. Complementary Market Segments',
        paragraphs: [
          'While growing households value gated detached homes for privacy and compound space, emerging commercial strips benefit from compact mixed-use blocks combining daily retail and offices.',
        ],
      },
    ],
  },

  // =========================================================================
  // 2. PROPERTY INVESTMENT GUIDES (4 articles, 4 distinct images)
  // =========================================================================
  {
    slug: 'why-preventive-property-management-protects-asset-value',
    title: 'Why Preventive Property Management Protects Long-Term Real Estate Value',
    category: 'Property Investment Guides',
    publishedAt: 'July 2026',
    readTime: '4 min read',
    excerpt:
      'Structured inspections, responsive maintenance, and clear tenant protocols safeguard building lifespan and preserve occupancy appeal.',
    author: 'Utedeco Global Editorial Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0014_ac599d08.jpg',
    coverImageAlt: 'Completed contemporary residential building with paved driveway and perimeter gate',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['property-management', 'property-development'],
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
  {
    slug: 'phased-capital-deployment-in-real-estate-development',
    title: 'Understanding Phased Capital Deployment in Nigerian Real Estate Investment',
    category: 'Property Investment Guides',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'How milestone-linked development allocation protects investors while supporting steady long-term equity accumulation.',
    author: 'Utedeco Global Advisory Desk',
    coverImage: '/images/editorial/investment-coins-growth-desktop.webp',
    coverImageAlt: 'Ascending brushed-gold coin columns with young green plants growing progressively taller',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['investment-advisory', 'property-development'],
    sections: [
      {
        id: 'stage-gated-allocation',
        heading: '1. Matching Capital Tranches to Verified Civil Milestones',
        paragraphs: [
          'Structured property investment avoids deploying capital blindly. Aligning capital schedules with site clearing, survey charting, foundation inspection, and structural completion maintains transparency.',
        ],
      },
    ],
  },
  {
    slug: 'patience-and-multi-year-stewardship-property-wealth',
    title: 'Long-Term Asset Stewardship: Why Real Estate Wealth Compounds With Patience',
    category: 'Property Investment Guides',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Why disciplined multi-year holding, corridor growth, and steady asset upkeep consistently outperform short-term property speculation.',
    author: 'Utedeco Global Advisory Desk',
    coverImage: '/images/editorial/investment-plant-growth-desktop.webp',
    coverImageAlt: 'Three growth stages of healthy green plants in charcoal and gold planters',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['investment-advisory', 'property-management'],
    sections: [
      {
        id: 'long-term-horizon',
        heading: '1. Nurturing Productive Real Estate Assets',
        paragraphs: [
          'Real estate rewards steady stewardship—selecting titled corridors early, supporting neighbourhood quality, and maintaining physical structures cleanly across market cycles.',
        ],
      },
    ],
  },
  {
    slug: 'risk-calibration-and-portfolio-diversification-real-estate',
    title: 'Risk Calibration Across Land, Residential, and Income-Producing Assets',
    category: 'Property Investment Guides',
    publishedAt: 'August 2026',
    readTime: '6 min read',
    excerpt:
      'Balancing capital preservation, liquidity needs, and development timelines across diversified Nigerian property tracks.',
    author: 'Utedeco Global Advisory Desk',
    coverImage: '/images/editorial/investment-horizon-compass-desktop.webp',
    coverImageAlt: 'Brushed-gold architectural compass, coin stack, ivory folio, and indoor sapling',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['investment-advisory', 'business-consultancy'],
    sections: [
      {
        id: 'balanced-mandate',
        heading: '1. Aligning Asset Class With Capital Horizon',
        paragraphs: [
          'Serviced growth-corridor land, build-to-hold rental residences, and commercial co-developments each carry distinct liquidity timelines and capital profiles that should match investor goals.',
        ],
      },
    ],
  },

  // =========================================================================
  // 3. CONSTRUCTION AND DEVELOPMENT TIPS (4 articles, 4 distinct images)
  // =========================================================================
  {
    slug: 'planning-residential-construction-for-long-term-durability',
    title: 'Planning Residential Construction for Structural Durability and Cost Control',
    category: 'Construction and Development Tips',
    publishedAt: 'July 2026',
    readTime: '6 min read',
    excerpt:
      'How early geotechnical review, realistic bill-of-quantities planning, and milestone supervision prevent costly rework during residential building projects.',
    author: 'Utedeco Global Editorial Team',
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
    ],
  },
  {
    slug: 'importance-of-site-grading-and-stormwater-drainage',
    title: 'Why Proper Site Grading and Road Drainage Must Come Before Vertical Construction',
    category: 'Construction and Development Tips',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Investing early in civil earthworks, culvert slopes, and compact sub-base roads protects building foundations for decades.',
    author: 'Utedeco Engineering Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0004_94343717.jpg',
    coverImageAlt: 'Heavy road grading equipment shaping estate access roads and earthworks',
    coverIsIllustrative: false,
    coverObjectTop: true,
    published: true,
    relatedServiceSlugs: ['construction', 'property-development'],
    sections: [
      {
        id: 'civil-foundation',
        heading: '1. Protecting Foundations From Seasonal Runoff',
        paragraphs: [
          'Proper road crowning, culvert sizing, and perimeter slope grading prevent rainwater accumulation around structural footings during intense rainy seasons.',
        ],
      },
    ],
  },
  {
    slug: 'structural-steel-and-concrete-quality-checks-on-site',
    title: 'Critical Reinforcement and Structural Frame Inspections During Building Works',
    category: 'Construction and Development Tips',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Practical checkpoints for steel bar sizing, concrete mix consistency, formwork alignment, and curing schedules on active sites.',
    author: 'Utedeco Engineering Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0026_28f9e346.jpg',
    coverImageAlt: 'Structural steel canopy beam and concrete blockwork under technical construction',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['construction'],
    sections: [
      {
        id: 'inspection-discipline',
        heading: '1. Never Skip Pre-Pour Formwork and Steel Verification',
        paragraphs: [
          'Before any slab or beam pour, supervising engineers should sign off rebar spacing, cover blocks, electrical conduits, and structural prop stability.',
        ],
      },
    ],
  },
  {
    slug: 'coordinating-multi-trade-site-supervision-estate-builds',
    title: 'Coordinating Multi-Unit Estate Builds Without Compromising Workmanship',
    category: 'Construction and Development Tips',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Managing masonry, MEP trades, finishing schedules, and material procurement cleanly across estate developments.',
    author: 'Utedeco Engineering Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0037_c629dcb4.jpg',
    coverImageAlt: 'Site engineers and project stakeholders reviewing blockwork progress on site',
    coverIsIllustrative: false,
    coverObjectTop: true,
    published: true,
    relatedServiceSlugs: ['construction', 'property-development'],
    sections: [
      {
        id: 'site-governance',
        heading: '1. Daily Site Logs and Clear Technical Sign-Offs',
        paragraphs: [
          'Clear trade sequencing keeps masonry, plumbing, electrical chasing, and plastering coordinated without rework.',
        ],
      },
    ],
  },

  // =========================================================================
  // 4. NIGERIAN PROPERTY BUYING ADVICE (4 articles, 4 distinct images)
  // =========================================================================
  {
    slug: 'due-diligence-checklist-before-buying-property-in-abuja',
    title: 'Practical Due Diligence Checklist Before Acquiring Property in Abuja',
    category: 'Nigerian Property Buying Advice',
    publishedAt: 'July 2026',
    readTime: '5 min read',
    excerpt:
      'Key physical, documentation, and professional verification steps every buyer should organize before committing capital to land or residential property.',
    author: 'Utedeco Global Editorial Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0006_0b39c4f9.jpg',
    coverImageAlt: 'On-site land measurement and terrain verification with survey team',
    coverIsIllustrative: false,
    coverObjectTop: true,
    published: true,
    relatedServiceSlugs: ['real-estate-sales', 'investment-advisory'],
    sections: [
      {
        id: 'physical-site-inspection',
        heading: '1. Conduct Thorough Physical Site Inspection',
        paragraphs: [
          'Every property evaluation begins on the ground. Beyond marketing photographs, prospective buyers should inspect road access, drainage patterns, neighbourhood utilities, and boundary markers in person—or through an appointed representative.',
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
        ],
      },
    ],
  },
  {
    slug: 'verifying-land-boundaries-and-plot-allocations-on-site',
    title: 'How to Confirm Physical Plot Beacons Match Official Survey Documents',
    category: 'Nigerian Property Buying Advice',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Why physical beacon inspection alongside a licensed surveyor protects buyers from boundary overlaps and encroachment.',
    author: 'Utedeco Advisory Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0053_749d6ee1.jpg',
    coverImageAlt: 'Plot documentation handover conducted directly on residential estate grounds',
    coverIsIllustrative: false,
    coverObjectTop: true,
    published: true,
    relatedServiceSlugs: ['real-estate-sales'],
    sections: [
      {
        id: 'beacon-matching',
        heading: '1. Walk Every Corner Coordinate Physically',
        paragraphs: [
          'Taking your independent surveyor directly to the parcel allows coordinate readings to be matched cleanly against AGIS or state registry records.',
        ],
      },
    ],
  },
  {
    slug: 'inspecting-finished-duplex-homes-beyond-paint-and-tiles',
    title: 'What Homebuyers Should Inspect Beyond Interior Paint and Tiles',
    category: 'Nigerian Property Buying Advice',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Practical building checks covering roof slopes, window sealing, borehole yield, earthing, and drainage before purchase closing.',
    author: 'Utedeco Advisory Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0012_cdc8accb.jpg',
    coverImageAlt: 'Completed detached home exterior showing carport and perimeter finishes',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['real-estate-sales', 'construction'],
    sections: [
      {
        id: 'technical-walkthrough',
        heading: '1. Inspect Hidden Utilities and Exterior Seals',
        paragraphs: [
          'Always test water pressure, inspect electrical distribution boards, check attic waterproofing, and observe compound stormwater gradients during viewings.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-formal-allocation-and-closing-documentation',
    title: 'Understanding Deed of Assignment, Survey Plans, and Handover Packs',
    category: 'Nigerian Property Buying Advice',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Clarifying essential closing paperwork so first-time and seasoned buyers secure clear, transferable property documentation.',
    author: 'Utedeco Advisory Team',
    coverImage: '/assets/aistudio/IMG-20261129-WA0035_e4397d45.jpg',
    coverImageAlt: 'Formal signed property documentation handover between stakeholders',
    coverIsIllustrative: false,
    coverObjectTop: true,
    published: true,
    relatedServiceSlugs: ['real-estate-sales', 'investment-advisory'],
    sections: [
      {
        id: 'clean-paperwork',
        heading: '1. Maintain Certified Copies of Every Instrument',
        paragraphs: [
          'Ensure receipts, allocation letters, registered survey copies, and properly executed conveyance deeds are properly archived and endorsed by qualified legal counsel.',
        ],
      },
    ],
  },

  // =========================================================================
  // 5. BUSINESS AND COMMERCIAL REAL ESTATE (4 articles, 4 distinct images)
  // =========================================================================
  {
    slug: 'structuring-transparent-landowner-developer-joint-ventures',
    title: 'Structuring Transparent Landowner and Developer Joint Ventures in Nigeria',
    category: 'Business and Commercial Real Estate',
    publishedAt: 'August 2026',
    readTime: '6 min read',
    excerpt:
      'Essential governance, valuation, timeline, and documentation principles that protect both landowners and capital sponsors.',
    author: 'Utedeco Global Corporate Desk',
    coverImage: '/images/editorial/partnership-jv-boardroom-desktop.webp',
    coverImageAlt: 'Landowners, institutional partners, and engineers aligning joint-venture architectural plans',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['business-consultancy', 'property-development'],
    sections: [
      {
        id: 'clear-terms',
        heading: '1. Define Roles, Milestones, and Governance Before Breaking Ground',
        paragraphs: [
          'Successful joint ventures require crystal-clear sharing ratios, verified title encumbrance clearance, milestone triggers, and transparent construction accounting.',
        ],
      },
    ],
  },
  {
    slug: 'demand-for-modern-logistics-warehousing-in-nigeria',
    title: 'Why Clean Logistics and Light-Industrial Real Estate Is Gaining Institutional Interest',
    category: 'Business and Commercial Real Estate',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Examining how supply chains, solar efficiency, and highway access shape modern warehouse and distribution yard requirements.',
    author: 'Utedeco Global Corporate Desk',
    coverImage: '/images/editorial/industrial-logistics-park-desktop.webp',
    coverImageAlt: 'Modern light-industrial logistics park with loading bays and solar roof panels',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['property-development', 'investment-advisory'],
    sections: [
      {
        id: 'supply-chain-real-estate',
        heading: '1. Operational Efficiency Starts With Site Layout',
        paragraphs: [
          'Heavy vehicle turning aprons, clear dock heights, solar energy integration, and reliable highway links drive commercial tenant longevity.',
        ],
      },
    ],
  },
  {
    slug: 'corporate-office-and-cooperative-housing-procurement-strategies',
    title: 'How Corporate Organizations and Cooperatives Structure Group Property Mandates',
    category: 'Business and Commercial Real Estate',
    publishedAt: 'August 2026',
    readTime: '5 min read',
    excerpt:
      'Pooling purchasing scale to secure documented estate allocations, unified infrastructure, and predictable staff housing delivery.',
    author: 'Utedeco Global Corporate Desk',
    coverImage: '/images/editorial/investors-hero-desktop.webp',
    coverImageAlt: 'Nigerian investment director reviewing corporate briefs with architectural samples and gold coins',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['business-consultancy', 'investment-advisory'],
    sections: [
      {
        id: 'cooperative-strength',
        heading: '1. Institutional Due Diligence at Scale',
        paragraphs: [
          'Cooperatives and corporate employers lower per-unit infrastructure costs while enforcing uniform legal and construction standards across all member allocations.',
        ],
      },
    ],
  },
  {
    slug: 'adaptive-commercial-and-mixed-use-building-planning',
    title: 'Designing Commercial and Mixed-Use Buildings for Multi-Tenant Longevity',
    category: 'Business and Commercial Real Estate',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Flexible floor plates, glazed frontage, acoustic zoning, and parking allocation keep commercial assets competitive.',
    author: 'Utedeco Global Corporate Desk',
    coverImage: '/assets/aistudio/IMG-20261129-WA0025_9cf64ba7.jpg',
    coverImageAlt: 'Contemporary glass-facade commercial building structure',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['construction', 'property-management'],
    sections: [
      {
        id: 'flexible-floorplates',
        heading: '1. Planning Spaces That Adapt Across Business Cycles',
        paragraphs: [
          'Generous natural lighting, clear structural spans, and separated utility metering allow commercial floors to serve offices, clinics, or showrooms smoothly.',
        ],
      },
    ],
  },

  // =========================================================================
  // 6. COMPANY NEWS AND ANNOUNCEMENTS (4 articles, 4 distinct images)
  // =========================================================================
  {
    slug: 'utedeco-global-corporate-positioning-and-international-outlook',
    title: 'Utedeco Global Strengthens Corporate Positioning for Institutional & International Engagement',
    category: 'Company News and Announcements',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Aligning Utedeco Global Limited and operating arm UTEDECO Properties around structured development, investor relations, and strategic partnerships.',
    author: 'Utedeco Global Communications',
    coverImage: '/images/editorial/about-hero-desktop.webp',
    coverImageAlt: 'Utedeco Global executives and directors reviewing master plans in sunlit Abuja boardroom',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['business-consultancy', 'investment-advisory'],
    sections: [
      {
        id: 'corporate-milestone',
        heading: '1. Building Value With Institutional Discipline',
        paragraphs: [
          'Under CEO Anthony A. Uwukhor, Utedeco Global Limited is expanding its structured governance, investor briefing desk, and project documentation workflows in Abuja.',
        ],
      },
    ],
  },
  {
    slug: 'signature-gardens-kuje-partnership-with-jiba-construction',
    title: 'Signature Gardens, Kuje Advances Through Strategic Partnership With Jiba Construction Limited',
    category: 'Company News and Announcements',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Showcasing our active residential and commercial estate initiative combining site planning, engineering coordination, and long-term ownership access.',
    author: 'Utedeco Global Communications',
    coverImage: '/assets/aistudio/IMG-20261129-WA0019_d843b886.jpg',
    coverImageAlt: 'Signature Gardens multi-unit estate construction site and residential progress',
    coverIsIllustrative: false,
    published: true,
    relatedServiceSlugs: ['property-development', 'construction'],
    sections: [
      {
        id: 'partnership-progress',
        heading: '1. Collaborative Estate Delivery in Kuje, Abuja',
        paragraphs: [
          'Working alongside Jiba Construction Limited, Signature Gardens integrates organized estate layouts, residential access, and commercial frontage opportunities for verified investors.',
        ],
      },
    ],
  },
  {
    slug: 'introducing-utedeco-business-network-and-upcoming-app',
    title: 'Introducing the Utedeco Business Network & Upcoming Digital Member Platform',
    category: 'Company News and Announcements',
    publishedAt: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'Empowering ethical property marketers, diaspora connectors, and partners with verified property briefs ahead of our dedicated app launch.',
    author: 'Utedeco Global Communications',
    coverImage: '/images/editorial/networking-event-desktop.webp',
    coverImageAlt: 'Nigerian professionals collaborating at a Utedeco corporate networking gathering',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['real-estate-sales', 'business-consultancy'],
    sections: [
      {
        id: 'network-vision',
        heading: '1. Your Network. Your Opportunity. Your Growth.',
        paragraphs: [
          'Our upcoming platform streamlines property brief access, physical inspection scheduling, client registration, and transparent milestone updates.',
        ],
      },
    ],
  },
  {
    slug: 'utedeco-network-training-and-member-onboarding-desk',
    title: 'Early Member Onboarding Opens Ahead of Utedeco Business Network App Release',
    category: 'Company News and Announcements',
    publishedAt: 'August 2026',
    readTime: '3 min read',
    excerpt:
      'Prospective marketers and corporate connectors can register now through our Abuja onboarding desk for pre-launch advisory briefings.',
    author: 'Utedeco Global Communications',
    coverImage: '/images/editorial/networking-walkthrough-studio-desktop.webp',
    coverImageAlt: 'Young Nigerian advisors reviewing verified property dossiers and digital tablets',
    coverIsIllustrative: true,
    published: true,
    relatedServiceSlugs: ['real-estate-sales'],
    sections: [
      {
        id: 'early-onboarding',
        heading: '1. Ethical Standards From Day One',
        paragraphs: [
          'Every network member is briefed on accurate property presentation, verified documentation standards, and direct Abuja inspection support.',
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

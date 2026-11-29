export interface ServiceItem {
  number: string
  slug: string
  title: string
  shortTitle: string
  summary: string
  description: string
  image: string
  imageAlt: string
  imageClassName?: string
  enquiryCategory: string
  pendingConfirmation?: boolean
  confirmationNote?: string
  deliverables: string[]
  process: Array<{ step: string; detail: string }>
  idealFor: string[]
  relatedSlugs: string[]
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'real-estate-sales',
    title: 'Real Estate Sales',
    shortTitle: 'Real Estate Sales',
    summary:
      'Structured property acquisition and disposition support connecting verified buyers, sellers, and landowners.',
    description:
      'UTEDECO Properties facilitates transparent residential, commercial, and land transactions across Nigeria. We assist buyers and property owners with property presentation, site inspections, documentation coordination, and transaction execution.',
    image: '/assets/aistudio/IMG-20261129-WA0053_749d6ee1.jpg',
    imageAlt: 'On-site plot allocation documentation handover at residential development',
    imageClassName: 'object-cover object-top',
    enquiryCategory: 'property-purchase',
    deliverables: [
      'Guided property search aligned with location and budget criteria',
      'Scheduled physical property inspections and site walk-throughs',
      'Coordinated offer submission and structured negotiation support',
      'Preliminary documentation checklists prior to independent legal verification',
      'Property listing and buyer sourcing for verified property owners',
    ],
    process: [
      {
        step: 'Requirement Brief',
        detail: 'Define preferred locations, property type, usage goals, and acquisition timeline.',
      },
      {
        step: 'Shortlisting & Inspection',
        detail: 'Review verified opportunities and conduct physical site visits with our team.',
      },
      {
        step: 'Due Diligence Coordination',
        detail: 'Facilitate access to title documentation for independent legal and survey review.',
      },
      {
        step: 'Transaction Closing',
        detail: 'Coordinate execution milestones and formal property handover.',
      },
    ],
    idealFor: [
      'Homebuyers seeking verified residential properties',
      'Corporate organizations acquiring operational spaces',
      'Property owners looking for structured sales representation',
    ],
    relatedSlugs: ['property-development', 'investment-advisory'],
  },
  {
    number: '02',
    slug: 'property-development',
    title: 'Property Development',
    shortTitle: 'Property Development',
    summary:
      'End-to-end residential, commercial, and estate development structured around architectural quality and viability.',
    description:
      'From land feasibility and concept planning through design coordination and delivery, UTEDECO Properties structures residential estates, mixed-use assets, and joint-venture developments tailored to practical market demand.',
    image: '/assets/aistudio/IMG-20261129-WA0019_d843b886.jpg',
    imageAlt: 'Multi-unit contemporary residential estate development under site completion',
    imageClassName: 'object-cover',
    enquiryCategory: 'property-development',
    deliverables: [
      'Site evaluation and preliminary development feasibility assessments',
      'Architectural design brief coordination and spatial planning',
      'Joint-venture development structuring with landowners and partners',
      'Development scheduling, budgeting, and delivery governance',
      'Estate infrastructure coordination and handover planning',
    ],
    process: [
      {
        step: 'Land & Feasibility Review',
        detail: 'Assess site characteristics, zoning context, access, and development viability.',
      },
      {
        step: 'Concept & Structuring',
        detail: 'Establish unit mix, architectural direction, and project delivery structure.',
      },
      {
        step: 'Execution Oversight',
        detail: 'Coordinate multidisciplinary engineering, construction, and procurement teams.',
      },
      {
        step: 'Completion & Disposition',
        detail: 'Manage quality sign-off, asset commissioning, and buyer or tenant onboarding.',
      },
    ],
    idealFor: [
      'Landowners exploring joint-venture development',
      'Institutional and private development sponsors',
      'Organizations planning custom estate or commercial builds',
    ],
    relatedSlugs: ['construction', 'business-consultancy'],
  },
  {
    number: '03',
    slug: 'construction',
    title: 'Construction Services',
    shortTitle: 'Construction',
    summary:
      'Disciplined residential, commercial, renovation, and civil infrastructure execution led by project oversight.',
    description:
      'Our construction practice delivers structured building works, structural renovations, and supporting civil infrastructure with clear scheduling, transparent material specifications, and active site supervision.',
    image: '/assets/aistudio/IMG-20261129-WA0026_28f9e346.jpg',
    imageAlt: 'Reinforced concrete and structural steel building framing during active construction',
    imageClassName: 'object-cover',
    enquiryCategory: 'construction',
    deliverables: [
      'New residential and commercial building construction',
      'Building renovation, structural remodeling, and space upgrades',
      'Civil works and estate infrastructure support',
      'Site supervision, progress reporting, and milestone tracking',
      'Procurement and material quality coordination',
    ],
    process: [
      {
        step: 'Scope & Drawings Review',
        detail: 'Evaluate architectural, structural, and MEP specifications alongside site conditions.',
      },
      {
        step: 'Work Plan & Schedule',
        detail: 'Define construction phases, resource allocation, and reporting cadence.',
      },
      {
        step: 'Supervised Execution',
        detail: 'Manage site workmanship, safety protocols, and stage-by-stage inspections.',
      },
      {
        step: 'Commissioning & Handover',
        detail: 'Conduct final snagging, systems checks, and formal site completion.',
      },
    ],
    idealFor: [
      'Private clients building bespoke residences',
      'Commercial owners undertaking ground-up builds or remodels',
      'Development partners requiring structured contracting execution',
    ],
    relatedSlugs: ['property-development', 'exterior-design'],
  },
  {
    number: '04',
    slug: 'investment-advisory',
    title: 'Investment Advisory',
    shortTitle: 'Investment Advisory',
    summary:
      'Objective real estate market analysis and acquisition guidance to support informed capital allocation.',
    description:
      'UTEDECO Properties assists individuals, diaspora buyers, and corporate investors in evaluating real estate opportunities based on location fundamentals, asset durability, and risk considerations without speculative promises.',
    image: '/assets/aistudio/IMG-20261129-WA0050_ec6d34e2.jpg',
    imageAlt: 'Real estate advisory consultation over an estate architectural scale model',
    imageClassName: 'object-cover object-top',
    enquiryCategory: 'investment-advisory',
    deliverables: [
      'Market corridor evaluation and demand assessment',
      'Property comparison based on location, utility, and holding horizon',
      'Portfolio diversification discussions across land, residential, and commercial assets',
      'Risk identification and pre-acquisition verification guidance',
      'Coordinated referrals for independent legal and valuation counsel',
    ],
    process: [
      {
        step: 'Objective Alignment',
        detail: 'Clarify capital budget, holding period, liquidity preferences, and risk tolerance.',
      },
      {
        step: 'Market Screening',
        detail: 'Identify suitable asset types and locations aligned with practical demand.',
      },
      {
        step: 'Option Evaluation',
        detail: 'Review site fundamentals, title status, and operational requirements.',
      },
      {
        step: 'Acquisition Support',
        detail: 'Coordinate next steps once independent due diligence is satisfied.',
      },
    ],
    idealFor: [
      'First-time real estate investors seeking structured guidance',
      'Diaspora Nigerians evaluating verified Abuja or national assets',
      'Corporate treasuries allocating capital to physical property',
    ],
    relatedSlugs: ['real-estate-sales', 'property-management'],
  },
  {
    number: '05',
    slug: 'property-management',
    title: 'Property Management',
    shortTitle: 'Property Management',
    summary:
      'Ongoing operational stewardship, tenant coordination, and preventive maintenance that protect asset condition.',
    description:
      'Consistent management preserves both physical building quality and tenant relationships. UTEDECO Properties oversees routine maintenance coordination, occupancy administration, and periodic inspection reporting for property owners.',
    image: '/assets/aistudio/IMG-20261129-WA0015_239f3f65.jpg',
    imageAlt: 'Completed twin contemporary residences with maintained paved courtyard and rooftop terraces',
    imageClassName: 'object-cover',
    enquiryCategory: 'property-management',
    deliverables: [
      'Tenant sourcing coordination and occupancy administration',
      'Scheduled property condition inspections and reporting',
      'Preventive and reactive building maintenance coordination',
      'Facility oversight for multi-unit residential and commercial buildings',
      'Transparent owner communication on property status and repairs',
    ],
    process: [
      {
        step: 'Asset Audit',
        detail: 'Inspect existing property condition, utilities, and occupancy status.',
      },
      {
        step: 'Management Plan',
        detail: 'Establish maintenance schedules, service protocols, and reporting frequency.',
      },
      {
        step: 'Ongoing Stewardship',
        detail: 'Oversee repairs, vendor coordination, and tenant communications.',
      },
      {
        step: 'Periodic Review',
        detail: 'Deliver structured updates on physical upkeep and operational needs.',
      },
    ],
    idealFor: [
      'Residential landlords and multi-unit estate owners',
      'Diaspora property owners needing trusted local oversight',
      'Commercial building owners prioritizing asset upkeep',
    ],
    relatedSlugs: ['real-estate-sales', 'interior-design'],
  },
  {
    number: '06',
    slug: 'business-consultancy',
    title: 'Business Consultancy',
    shortTitle: 'Business Consultancy',
    summary:
      'Strategic advisory for real estate ventures, operational planning, procurement, and project structuring.',
    description:
      'We support developers, institutional landowners, and property-focused enterprises with practical feasibility planning, vendor coordination, project governance, and commercial structuring.',
    image: '/assets/aistudio/IMG-20261129-WA0037_c629dcb4.jpg',
    imageAlt: 'Project stakeholders and engineers reviewing estate construction progress on site',
    imageClassName: 'object-cover object-top',
    enquiryCategory: 'business-consultancy',
    deliverables: [
      'Real estate venture structuring and market entry planning',
      'Development project coordination and stakeholder alignment',
      'Procurement and supply chain advisory for building projects',
      'Commercial space strategy for expanding organizations',
      'Structured operational reviews for property portfolios',
    ],
    process: [
      {
        step: 'Diagnostic Review',
        detail: 'Examine project goals, constraints, resources, and operational readiness.',
      },
      {
        step: 'Strategic Framework',
        detail: 'Develop actionable recommendations covering scope, partners, and sequencing.',
      },
      {
        step: 'Implementation Support',
        detail: 'Assist leadership teams in coordinating consultants and vendors.',
      },
      {
        step: 'Review & Handover',
        detail: 'Evaluate execution milestones against agreed operational objectives.',
      },
    ],
    idealFor: [
      'Growing real estate enterprises and landowners',
      'Organizations planning corporate facility expansion',
      'Institutional partners evaluating development collaborations',
    ],
    relatedSlugs: ['property-development', 'investment-advisory'],
  },
  {
    number: '07',
    slug: 'interior-design',
    title: 'Interior Design',
    shortTitle: 'Interior Design',
    summary:
      'Functional, refined residential and corporate interior planning, material selection, and spatial execution.',
    description:
      'Thoughtful interior environments balance spatial flow, natural light, durable finishes, and everyday usability. This service focus complements our development and construction work and is currently being formalized pending final confirmation by UTEDECO management.',
    image: '/images/luxury-apartment-interior.png',
    imageAlt: 'Modern residential interior living space and finishing study',
    imageClassName: 'object-cover',
    enquiryCategory: 'interior-exterior-design',
    pendingConfirmation: true,
    confirmationNote:
      'Service scope and commercial packages for Interior Design are pending final confirmation by UTEDECO management. Enquiries are welcome for project scoping discussions.',
    deliverables: [
      'Interior spatial layout and functional zoning concepts',
      'Finish, lighting, cabinetry, and surface material direction',
      'Residential living, hospitality, and corporate office space planning',
      'Fit-out coordination alongside building and renovation teams',
    ],
    process: [
      {
        step: 'Spatial Brief',
        detail: 'Review room dimensions, lifestyle or workplace workflows, and finish preferences.',
      },
      {
        step: 'Concept Direction',
        detail: 'Prepare material palettes, lighting notes, and spatial arrangement studies.',
      },
      {
        step: 'Execution Coordination',
        detail: 'Align interior finishing schedules with renovation or construction works.',
      },
    ],
    idealFor: [
      'Homeowners furnishing or remodeling new residences',
      'Corporate offices updating client-facing and team workspaces',
      'Developers aligning show-unit finishes with market positioning',
    ],
    relatedSlugs: ['exterior-design', 'construction'],
  },
  {
    number: '08',
    slug: 'exterior-design',
    title: 'Exterior Design',
    shortTitle: 'Exterior Design',
    summary:
      'Architectural facade composition, compound planning, and outdoor environment coordination.',
    description:
      'A building’s exterior defines first impressions, climate responsiveness, and long-term maintenance durability. Exterior Design offerings are currently being structured pending final confirmation by UTEDECO management.',
    image: '/assets/aistudio/IMG-20261129-WA0009_36ec30dd.jpg',
    imageAlt: 'Contemporary white and charcoal exterior building facade with paved driveway and landscaping',
    imageClassName: 'object-cover',
    enquiryCategory: 'interior-exterior-design',
    pendingConfirmation: true,
    confirmationNote:
      'Service scope and commercial packages for Exterior Design are pending final confirmation by UTEDECO management. Enquiries are welcome for project scoping discussions.',
    deliverables: [
      'Facade styling, cladding, and external finish coordination',
      'Compound layout, perimeter walling, and driveway planning',
      'Outdoor living, courtyard, and landscape integration notes',
      'Facade modernization concepts for existing buildings',
    ],
    process: [
      {
        step: 'Site & Elevation Review',
        detail: 'Assess existing structural elevations, sun orientation, and compound boundaries.',
      },
      {
        step: 'Facade & Compound Concept',
        detail: 'Establish cohesive material treatments, entry framing, and outdoor circulation.',
      },
      {
        step: 'Implementation Alignment',
        detail: 'Coordinate exterior specifications with site engineers and contractors.',
      },
    ],
    idealFor: [
      'Property owners modernizing building facades and compounds',
      'Residential estates seeking cohesive architectural streetscapes',
      'Commercial buildings enhancing street-level arrival presence',
    ],
    relatedSlugs: ['interior-design', 'property-development'],
  },
]

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug)
}

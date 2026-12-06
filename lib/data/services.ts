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
    slug: 'property-development',
    title: 'Real Estate Development',
    shortTitle: 'Real Estate Development',
    summary:
      'Identification, acquisition, planning and development of strategic residential, commercial and mixed-use real estate opportunities.',
    description:
      'Utedeco Global identifies, acquires, plans, and develops residential, commercial, and mixed-use real estate opportunities—structured around market intelligence, due diligence, and sustainable community growth.',
    image: '/assets/aistudio/IMG-20261129-WA0019_d843b886.jpg',
    imageAlt: 'Multi-unit contemporary residential estate development under site completion',
    imageClassName: 'object-cover',
    enquiryCategory: 'property-development',
    deliverables: [
      'Opportunity identification and preliminary development feasibility assessment',
      'Strategic residential, commercial, and mixed-use land acquisition planning',
      'Land and property due diligence coordination prior to mobilization',
      'Development scheduling, budgeting, and stakeholder alignment',
      'Estate infrastructure coordination and community delivery',
    ],
    process: [
      {
        step: 'Opportunity & Feasibility',
        detail: 'Assess market demand, zoning context, access infrastructure, and financial viability.',
      },
      {
        step: 'Due Diligence & Structuring',
        detail: 'Verify land documentation, establish unit mix, and structure the development framework.',
      },
      {
        step: 'Execution Oversight',
        detail: 'Coordinate multidisciplinary engineering, construction, and quality supervision.',
      },
      {
        step: 'Handover & Optimisation',
        detail: 'Manage asset commissioning, buyer or institutional onboarding, and long-term value retention.',
      },
    ],
    idealFor: [
      'Institutional and private development sponsors',
      'Landowners exploring joint-venture estate development',
      'Organizations seeking structured residential or commercial developments',
    ],
    relatedSlugs: ['investment-advisory', 'construction'],
  },
  {
    number: '02',
    slug: 'investment-advisory',
    title: 'Property Investment',
    shortTitle: 'Property Investment',
    summary:
      'Identifying property investment opportunities and structuring viable investment propositions with a focus on long-term value creation.',
    description:
      'We identify high-potential Nigerian property investment opportunities and structure viable propositions for local, diaspora, and institutional investors based on research, transparency, and professional risk assessment.',
    image: '/images/editorial/investors-hero-desktop.webp',
    imageAlt: 'Nigerian real estate investment executive reviewing mandate documents beside stone architectural samples, green plant, and stacked gold coins',
    imageClassName: 'object-cover object-top',
    enquiryCategory: 'investment-advisory',
    deliverables: [
      'Market corridor evaluation and demand intelligence across Abuja and Nigeria',
      'Investment structuring with transparent capital horizon and risk framing',
      'Portfolio diversification across residential, commercial, and strategic land assets',
      'Pre-acquisition title verification support and independent legal referrals',
      'Institutional and diaspora briefing dossiers upon mandate enquiry',
    ],
    process: [
      {
        step: 'Mandate Alignment',
        detail: 'Clarify capital horizon, asset preference, liquidity goals, and risk tolerance.',
      },
      {
        step: 'Due Diligence Screening',
        detail: 'Review site fundamentals, statutory title status, and market absorption.',
      },
      {
        step: 'Investment Structuring',
        detail: 'Define commercial terms, governance responsibilities, and participation structure.',
      },
      {
        step: 'Deployment & Monitoring',
        detail: 'Support capital deployment with transparent progress updates and asset stewardship.',
      },
    ],
    idealFor: [
      'Private, high-net-worth, and diaspora investors',
      'Real estate investment groups and cooperative societies',
      'Institutional funds and family offices evaluating Nigerian property',
    ],
    relatedSlugs: ['property-development', 'business-consultancy'],
  },
  {
    number: '03',
    slug: 'construction',
    title: 'Construction and Project Management',
    shortTitle: 'Construction & Project Management',
    summary:
      'Coordinating development activities, construction partnerships, project supervision and delivery processes.',
    description:
      'Utedeco Global coordinates building works, civil infrastructure, construction partnerships, and site supervision to ensure durable structural quality, schedule accountability, and transparent execution.',
    image: '/assets/aistudio/IMG-20261129-WA0026_28f9e346.jpg',
    imageAlt: 'Reinforced concrete and structural steel building framing during active construction',
    imageClassName: 'object-cover',
    enquiryCategory: 'construction',
    deliverables: [
      'Residential, commercial, and estate construction coordination',
      'Construction partner mobilization and technical supervision',
      'Civil works, access roads, and supporting estate infrastructure',
      'Stage-gated site inspections, progress documentation, and milestone tracking',
      'Material specification review and handover commissioning',
    ],
    process: [
      {
        step: 'Technical Review',
        detail: 'Evaluate architectural, structural, and MEP specifications alongside site conditions.',
      },
      {
        step: 'Work Plan & Mobilization',
        detail: 'Align construction partnerships, timelines, and reporting cadence.',
      },
      {
        step: 'Supervised Execution',
        detail: 'Conduct routine site supervision, workmanship checks, and milestone verification.',
      },
      {
        step: 'Commissioning & Handover',
        detail: 'Complete snagging inspections and formal project delivery documentation.',
      },
    ],
    idealFor: [
      'Private clients and diaspora homeowners building in Abuja',
      'Commercial developers requiring disciplined project management',
      'Joint-venture partners seeking accountable construction delivery',
    ],
    relatedSlugs: ['property-development', 'business-consultancy'],
  },
  {
    number: '04',
    slug: 'real-estate-sales',
    title: 'Real Estate Marketing and Advisory',
    shortTitle: 'Marketing & Advisory',
    summary:
      'Providing property marketing, market intelligence, investment guidance and transaction support.',
    description:
      'We connect verified buyers, institutional purchasers, and landowners through market intelligence, structured property positioning, physical inspections, and transparent transaction support.',
    image: '/assets/aistudio/IMG-20261129-WA0053_749d6ee1.jpg',
    imageAlt: 'On-site plot allocation documentation handover at residential development',
    imageClassName: 'object-cover object-top',
    enquiryCategory: 'property-purchase',
    deliverables: [
      'Structured buyer sourcing and property marketing campaigns',
      'Abuja market intelligence and comparative property advisory',
      'Guided physical site inspections and walkthrough coordination',
      'Preliminary documentation review ahead of independent legal searches',
      'Structured transaction negotiation and closing coordination',
    ],
    process: [
      {
        step: 'Requirement Brief',
        detail: 'Define preferred districts, asset category, usage goals, and timeline.',
      },
      {
        step: 'Inspection & Intelligence',
        detail: 'Review verified opportunities alongside physical inspections and market context.',
      },
      {
        step: 'Due Diligence Coordination',
        detail: 'Facilitate access to title documentation for independent legal and survey checks.',
      },
      {
        step: 'Transaction Closing',
        detail: 'Coordinate documentation milestones and formal property handover.',
      },
    ],
    idealFor: [
      'Homebuyers and commercial occupiers seeking verified assets',
      'Property owners and developers seeking credible market representation',
      'International and diaspora buyers requiring on-ground advisory',
    ],
    relatedSlugs: ['investment-advisory', 'property-management'],
  },
  {
    number: '05',
    slug: 'business-consultancy',
    title: 'Joint Ventures and Strategic Partnerships',
    shortTitle: 'Joint Ventures & Partnerships',
    summary:
      'Collaborating with landowners, investors, developers, institutions and private-sector organisations to unlock development opportunities.',
    description:
      'Utedeco Global structures transparent joint ventures and institutional collaborations—aligning landowners, capital partners, construction companies, financial institutions, and corporate organizations around clearly defined responsibilities.',
    image: '/assets/aistudio/IMG-20261129-WA0037_c629dcb4.jpg',
    imageAlt: 'Project stakeholders and engineers reviewing estate construction progress on site',
    imageClassName: 'object-cover object-top',
    enquiryCategory: 'partnership',
    deliverables: [
      'Joint-venture structuring between landowners and capital sponsors',
      'Strategic partnership origination for estates and commercial infrastructure',
      'Cooperative society and institutional housing collaboration frameworks',
      'Technical and financial partner coordination across project lifecycles',
      'Transparent role definition and governance documentation support',
    ],
    process: [
      {
        step: 'Partner & Asset Screening',
        detail: 'Evaluate land title, partner capabilities, and shared development objectives.',
      },
      {
        step: 'Commercial Structuring',
        detail: 'Define equity, responsibilities, governance oversight, and milestone deliverables.',
      },
      {
        step: 'Formal Documentation',
        detail: 'Coordinate legal counsel review and binding joint-venture agreements.',
      },
      {
        step: 'Joint Execution',
        detail: 'Mobilize development teams and deliver periodic stakeholder reporting.',
      },
    ],
    idealFor: [
      'Landowners holding verified urban or growth-corridor plots',
      'Private, institutional, and international development partners',
      'Construction firms, financial institutions, and cooperative organizations',
    ],
    relatedSlugs: ['property-development', 'investment-advisory'],
  },
  {
    number: '06',
    slug: 'property-management',
    title: 'Property and Asset Management',
    shortTitle: 'Property & Asset Management',
    summary:
      'Supporting property owners and investors through property administration, management and asset optimisation.',
    description:
      'Consistent asset administration preserves structural longevity, tenant satisfaction, and long-term property value. Utedeco Global supports owners and investors with occupancy coordination, maintenance planning, and asset optimisation.',
    image: '/assets/aistudio/IMG-20261129-WA0015_239f3f65.jpg',
    imageAlt: 'Completed twin contemporary residences with maintained paved courtyard and rooftop terraces',
    imageClassName: 'object-cover',
    enquiryCategory: 'property-management',
    deliverables: [
      'Property administration and structured tenant coordination',
      'Scheduled physical condition inspections and asset audits',
      'Preventive and reactive maintenance oversight',
      'Asset optimisation guidance for residential and commercial estates',
      'Clear periodic reporting for resident and diaspora owners',
    ],
    process: [
      {
        step: 'Asset Audit',
        detail: 'Inspect existing structural condition, utilities, documentation, and occupancy.',
      },
      {
        step: 'Management Framework',
        detail: 'Establish maintenance schedules, service protocols, and reporting cadence.',
      },
      {
        step: 'Operational Stewardship',
        detail: 'Oversee repairs, facility vendors, and tenant administration.',
      },
      {
        step: 'Value Optimisation',
        detail: 'Review asset performance and upkeep needs periodically with owners.',
      },
    ],
    idealFor: [
      'Individual landlords and multi-unit estate owners',
      'Diaspora and international property owners needing Abuja oversight',
      'Institutional property holders focused on asset preservation',
    ],
    relatedSlugs: ['real-estate-sales', 'investment-advisory'],
  },
]

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug)
}

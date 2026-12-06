export const PROJECT_CATEGORIES = [
  'All Projects',
  'Development Partnerships',
  'Completed Projects',
  'Ongoing Developments',
  'Upcoming Projects',
  'Selected Advisory Engagements',
] as const

export type ProjectCategory = Exclude<(typeof PROJECT_CATEGORIES)[number], 'All Projects'>

export interface ProjectItem {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  location: string
  status: 'Active Initiative' | 'Completed' | 'Ongoing' | 'Upcoming' | 'Partnership' | 'Advisory'
  timeline?: string
  partner?: string
  involvement: string
  published: boolean
  summary: string
  scope: string[]
  image?: {
    src: string
    alt: string
  }
}

export interface CompanyGalleryPhoto {
  id: string
  src: string
  alt: string
  title: string
  category: ProjectCategory
  discipline: string
  location: string
  involvement: string
  portrait?: boolean
  objectTop?: boolean
}

export const VERIFIED_PROJECTS: ProjectItem[] = [
  {
    id: 'signature-gardens-kuje',
    slug: 'signature-gardens-kuje-abuja',
    title: 'Signature Gardens, Kuje, Abuja',
    category: 'Development Partnerships',
    location: 'Kuje, Federal Capital Territory, Abuja, Nigeria',
    status: 'Active Initiative',
    timeline: 'Active 2026 Corporate Initiative (detailed phase schedule available on request)',
    partner: 'Jiba Construction Limited',
    involvement:
      'Structured estate development, strategic partnership & long-term investment delivery alongside Jiba Construction Limited',
    published: true,
    summary:
      'Signature Gardens is a residential and commercial estate development initiative undertaken in partnership with Jiba Construction Limited. The project reflects our commitment to structured property development, strategic collaboration, and creating opportunities for land ownership and long-term property investment.',
    scope: [
      'Residential and commercial estate planning',
      'Joint development execution with Jiba Construction Limited',
      'Verified project documentation & corporate presentation available on request',
    ],
    image: {
      src: '/assets/aistudio/IMG-20261129-WA0019_d843b886.jpg',
      alt: 'Residential and commercial estate development site preparation and housing units',
    },
  },
]

// Curated authentic field, construction, and residential development photographs supplied by the company.
export const COMPANY_GALLERY: CompanyGalleryPhoto[] = [
  {
    id: 'res-detached-01',
    src: '/assets/aistudio/IMG-20261129-WA0022_747d60ca.jpg',
    alt: 'Completed white contemporary duplex with glass balcony and landscaped frontage',
    title: 'Contemporary Detached Residence',
    category: 'Completed Projects',
    discipline: 'Real Estate Development',
    location: 'Abuja, Nigeria',
    involvement: 'Residential build delivery & exterior compound finishing',
    portrait: true,
  },
  {
    id: 'res-twin-02',
    src: '/assets/aistudio/IMG-20261129-WA0015_239f3f65.jpg',
    alt: 'Twin modern residential buildings with rooftop terraces and paved courtyard',
    title: 'Twin Rooftop Terrace Residences',
    category: 'Completed Projects',
    discipline: 'Real Estate Development',
    location: 'Abuja, Nigeria',
    involvement: 'Multi-unit residential execution & site paving works',
    portrait: true,
  },
  {
    id: 'res-duplex-03',
    src: '/assets/aistudio/IMG-20261129-WA0012_cdc8accb.jpg',
    alt: 'Finished modern detached home with dark stone accent wall and carport',
    title: 'Modern Detached Family Home',
    category: 'Completed Projects',
    discipline: 'Residential Architecture & Build',
    location: 'Abuja, Nigeria',
    involvement: 'Full building construction & architectural facade delivery',
  },
  {
    id: 'ext-facade-05',
    src: '/assets/aistudio/IMG-20261129-WA0009_36ec30dd.jpg',
    alt: 'Finished two-storey modern facade with black slate cladding and interlock driveway',
    title: 'Contemporary Corner Residence Facade',
    category: 'Completed Projects',
    discipline: 'Residential Construction & Finishing',
    location: 'Abuja, Nigeria',
    involvement: 'Exterior elevation finishing & compound interlock works',
    portrait: true,
  },
  {
    id: 'ext-semi-06',
    src: '/assets/aistudio/IMG-20261129-WA0016_a9cb0d27.jpg',
    alt: 'Semi-detached residential building with modern gatehouse and glass balconies',
    title: 'Semi-Detached Estate Elevations',
    category: 'Completed Projects',
    discipline: 'Residential Estate',
    location: 'Abuja, Nigeria',
    involvement: 'Semi-detached construction & perimeter gatehouse execution',
    portrait: true,
  },
  {
    id: 'con-grading-07',
    src: '/assets/aistudio/IMG-20261129-WA0004_94343717.jpg',
    alt: 'Site earthworks, access road grading, and engineering supervision with heavy machinery',
    title: 'Site Grading & Access Road Works',
    category: 'Ongoing Developments',
    discipline: 'Civil Infrastructure',
    location: 'Abuja, Nigeria',
    involvement: 'Site clearing, internal road grading & civil oversight',
    objectTop: true,
  },
  {
    id: 'con-steel-08',
    src: '/assets/aistudio/IMG-20261129-WA0026_28f9e346.jpg',
    alt: 'Structural steel I-beam canopy and concrete blockwork construction',
    title: 'Structural Concrete & Steel Canopy',
    category: 'Ongoing Developments',
    discipline: 'Construction & Project Management',
    location: 'Abuja, Nigeria',
    involvement: 'Structural steel framing, masonry & quality supervision',
    portrait: true,
  },
  {
    id: 'con-shell-09',
    src: '/assets/aistudio/IMG-20261129-WA0018_36a193cd.jpg',
    alt: 'Reinforced concrete architectural shell with scaffolding during construction',
    title: 'Architectural Concrete Shell',
    category: 'Ongoing Developments',
    discipline: 'Core & Shell Build',
    location: 'Abuja, Nigeria',
    involvement: 'Reinforced concrete frame construction & stage inspection',
  },
  {
    id: 'con-team-11',
    src: '/assets/aistudio/IMG-20261129-WA0037_c629dcb4.jpg',
    alt: 'Project team inspecting multi-unit blockwork development on site',
    title: 'Active Site Supervision & Review',
    category: 'Development Partnerships',
    discipline: 'Joint Development Review',
    location: 'Abuja, Nigeria',
    involvement: 'Joint-venture technical supervision & milestone verification',
    objectTop: true,
  },
  {
    id: 'res-handover-12',
    src: '/assets/aistudio/IMG-20261129-WA0053_749d6ee1.jpg',
    alt: 'On-site plot documentation handover with completed estate homes behind',
    title: 'Estate Plot Documentation Handover',
    category: 'Development Partnerships',
    discipline: 'Landowner & Buyer Allocation',
    location: 'Abuja, Nigeria',
    involvement: 'Documentation coordination & formal on-site allocation handover',
    portrait: true,
    objectTop: true,
  },
  // Upcoming Projects — real site preparation, corridor opening & expansion phases
  {
    id: 'upc-corridor-01',
    src: '/assets/aistudio/IMG-20261129-WA0000_ed6e7d23.jpg',
    alt: 'Engineers walking cleared highland development corridor prior to estate layout pegging',
    title: 'Hillside Estate Corridor Expansion',
    category: 'Upcoming Projects',
    discipline: 'Pre-Development Site Prep',
    location: 'FCT Abuja Growth Corridor',
    involvement: 'Topographical terrain walk, perimeter layout planning & road alignment',
    objectTop: true,
  },
  {
    id: 'upc-access-02',
    src: '/assets/aistudio/IMG-20261129-WA0001_6a15475c.jpg',
    alt: 'Civil engineers inspecting cleared red-earth access corridor for proposed phase expansion',
    title: 'Phase II Access Corridor & Drainage Planning',
    category: 'Upcoming Projects',
    discipline: 'Infrastructure Masterplanning',
    location: 'FCT Abuja, Nigeria',
    involvement: 'Pre-construction civil access evaluation & drainage routing review',
    objectTop: true,
  },
  {
    id: 'upc-commercial-03',
    src: '/assets/aistudio/IMG-20261129-WA0017_b7fd5960.jpg',
    alt: 'Multi-storey concrete structural frame prepared for next-phase mixed-use completion',
    title: 'Multi-Level Mixed-Use Structure Expansion',
    category: 'Upcoming Projects',
    discipline: 'Mixed-Use Development',
    location: 'Abuja, Nigeria',
    involvement: 'Structural assessment & staged capital mobilization planning',
  },
  {
    id: 'upc-housing-04',
    src: '/assets/aistudio/IMG-20261129-WA0021_06fe5743.jpg',
    alt: 'Project supervisors standing beside active multi-level concrete terrace frame',
    title: 'Terrace Residential Cluster Pipeline',
    category: 'Upcoming Projects',
    discipline: 'Residential Pipeline',
    location: 'Abuja, Nigeria',
    involvement: 'Pipeline development appraisal & phased unit delivery structuring',
    objectTop: true,
  },
  // Selected Advisory Engagements — real on-site survey, landowner & technical advisory works
  {
    id: 'adv-survey-01',
    src: '/assets/aistudio/IMG-20261129-WA0006_0b39c4f9.jpg',
    alt: 'Field survey measurement and land clearing supervision on site',
    title: 'On-Site Survey & Boundary Verification',
    category: 'Selected Advisory Engagements',
    discipline: 'Land Due Diligence',
    location: 'Abuja, Nigeria',
    involvement: 'Boundary verification, survey supervision & feasibility advisory',
    objectTop: true,
  },
  {
    id: 'adv-landowner-02',
    src: '/assets/aistudio/IMG-20261129-WA0002_1a6dedb2.jpg',
    alt: 'Landowners and advisory team reviewing heavy earthworks and parcel demarcation',
    title: 'Landowner Parcel Evaluation & JV Mandate',
    category: 'Selected Advisory Engagements',
    discipline: 'Joint-Venture Advisory',
    location: 'Abuja, Nigeria',
    involvement: 'Site suitability appraisal & landowner development structuring',
    objectTop: true,
  },
  {
    id: 'adv-feasibility-03',
    src: '/assets/aistudio/IMG-20261129-WA0003_fb3205b8.jpg',
    alt: 'Project advisors evaluating terrain elevation and surrounding road access on cleared land',
    title: 'Topography & Development Feasibility Study',
    category: 'Selected Advisory Engagements',
    discipline: 'Technical & Market Advisory',
    location: 'Abuja, Nigeria',
    involvement: 'Access corridor review, grading scope assessment & investment framing',
    objectTop: true,
  },
  {
    id: 'adv-audit-04',
    src: '/assets/aistudio/IMG-20261129-WA0040_80c5cb87.jpg',
    alt: 'Safety-vested supervisors reviewing masonry quality and site progress across blockwork',
    title: 'Contractor Quality Audit & Milestone Review',
    category: 'Selected Advisory Engagements',
    discipline: 'Construction Supervision Advisory',
    location: 'Abuja, Nigeria',
    involvement: 'Independent stage inspection, masonry quality check & progress sign-off',
    objectTop: true,
  },
]

export function getPublishedProjects(): ProjectItem[] {
  return VERIFIED_PROJECTS.filter((project) => project.published)
}

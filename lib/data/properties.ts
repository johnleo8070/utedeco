export type PropertyType =
  | 'Residential'
  | 'Commercial'
  | 'Land'
  | 'Mixed-Use'
  | 'Industrial'

export type PropertyTransactionType = 'For Sale' | 'For Lease' | 'Joint Venture'

export interface PropertyListing {
  id: string
  slug: string
  title: string
  propertyType: PropertyType
  transactionType: PropertyTransactionType
  location: string
  city: string
  state: string
  priceDisplay: string
  priceNumeric?: number
  bedrooms?: number
  bathrooms?: number
  areaSqm?: number
  status: 'Available' | 'Under Offer' | 'Sold'
  approved: boolean
  featured: boolean
  summary: string
  description: string
  features: string[]
  titleDocument?: string
  images: Array<{
    src: string
    alt: string
    isIllustrative?: boolean
  }>
}

// Curated acquisition and sourcing opportunities structured across all 5 categories.
// Exact pricing, survey plans, and title instruments are issued upon direct enquiry and verification.
export const VERIFIED_PROPERTIES: PropertyListing[] = [
  // ======================== RESIDENTIAL (5) ========================
  {
    id: 'res-01',
    slug: 'contemporary-detached-duplex-abuja',
    title: 'Contemporary 4-Bedroom Detached Residence Mandate',
    propertyType: 'Residential',
    transactionType: 'For Sale',
    location: 'Guzape / Katampe Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    bedrooms: 4,
    bathrooms: 5,
    areaSqm: 520,
    status: 'Available',
    approved: true,
    featured: true,
    summary:
      'Finished contemporary detached residence featuring glass terrace balconies, paved forecourt, and private perimeter security.',
    description:
      'A well-finished residential opportunity suited to owner-occupiers, diaspora families, or corporate housing allocation in Abuja. Features spacious natural-lit living volumes, modern facade cladding, paved compound circulation, and coordinated pre-acquisition title inspection.',
    features: [
      '4 En-suite Bedrooms + Guest Chalet Option',
      'Interlocked Forecourt & Security Gatehouse',
      'Glass Terrace Balconies & Contemporary Facade',
      'Facilitated Independent Legal Title Verification',
    ],
    titleDocument: 'Subject to Independent Legal Search',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0022_747d60ca.jpg',
        alt: 'White contemporary detached duplex with glass balconies and landscaped frontage',
      },
    ],
  },
  {
    id: 'res-02',
    slug: 'twin-rooftop-terrace-residences-abuja',
    title: 'Twin Rooftop Terrace Smart Homes Opportunity',
    propertyType: 'Residential',
    transactionType: 'For Sale',
    location: 'Lugbe / Airport Road Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 450,
    status: 'Available',
    approved: true,
    featured: true,
    summary:
      'Dual modern terrace residences featuring upper rooftop lounges, durable exterior finishes, and generous compound parking.',
    description:
      'Designed for multi-family ownership or long-term executive rental yield, these twin residential units pair practical interior zoning with rooftop leisure terraces and low-maintenance exterior paving.',
    features: [
      'Rooftop Lounge & Entertainment Terrace',
      'Paved Multi-Car Driveway',
      'Dedicated Water & Utility Infrastructure',
      'Guided Physical Site Inspection Available',
    ],
    titleDocument: 'Documentation Provided on Briefing',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0015_239f3f65.jpg',
        alt: 'Twin modern residential buildings with rooftop terraces and paved courtyard',
      },
    ],
  },
  {
    id: 'res-03',
    slug: 'modern-family-home-carport-abuja',
    title: 'Modern Detached Family Home With Covered Carport',
    propertyType: 'Residential',
    transactionType: 'For Sale',
    location: 'Kuje / Airport Express Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 480,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Detached residential build featuring natural stone accent masonry, covered steel carport, and manicured frontage.',
    description:
      'A calm residential sanctuary balancing durable masonry detailing, shaded covered parking, and perimeter security within an accessible Abuja residential district.',
    features: [
      'Covered Steel Frame Carport',
      'Natural Stone Accent Facade',
      'Fitted Kitchen & Spacious Family Lounge',
      'Direct Advisory Desk Transaction Support',
    ],
    titleDocument: 'Verification Supported via Legal Counsel',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0012_cdc8accb.jpg',
        alt: 'Finished modern detached home with dark stone accent wall and carport',
      },
    ],
  },
  {
    id: 'res-04',
    slug: 'gated-courtyard-family-villa-abuja',
    title: 'Gated Courtyard Contemporary Family Villa',
    propertyType: 'Residential',
    transactionType: 'For Sale',
    location: 'Gwarinpa / Karsana Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    bedrooms: 5,
    bathrooms: 5,
    areaSqm: 600,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Spacious 5-bedroom private residence with full perimeter privacy fencing, clean driveway paving, and dual living areas.',
    description:
      'Positioned for discerning family buyers or diaspora homeowners seeking move-in-ready residential comfort paired with Utedeco Global stewardship and preventive maintenance options.',
    features: [
      '5 En-suite Bedrooms Across Two Floors',
      'Heavy-Duty Security Perimeter & Gate',
      'Dual Living & Formal Dining Volumes',
      'Optional Diaspora Property Management',
    ],
    titleDocument: 'Full Verification Checklist Issued',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0014_ac599d08.jpg',
        alt: 'Completed white residential villa with paved courtyard and black perimeter gate',
      },
    ],
  },
  {
    id: 'res-05',
    slug: 'semi-detached-estate-residences-kuje',
    title: 'Semi-Detached Estate Residence Brief — Kuje Axis',
    propertyType: 'Residential',
    transactionType: 'For Sale',
    location: 'Kuje, FCT',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    bedrooms: 4,
    bathrooms: 4,
    areaSqm: 380,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Modern semi-detached residence offering private entryways, perimeter security gatehouse, and estate road connectivity.',
    description:
      'An accessible residential entry point for individual homeowners and cooperative members prioritizing organised estate security and durable architectural design.',
    features: [
      'Private Forecourt & Gatehouse',
      'Modern Glass Balcony Detailing',
      'Accessible Internal Estate Road Network',
      'Flexible Acquisition Briefing Schedule',
    ],
    titleDocument: 'Estate Allocation & Survey Verified',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0016_a9cb0d27.jpg',
        alt: 'Semi-detached residential building with modern gatehouse and glass balconies',
      },
    ],
  },

  // ======================== COMMERCIAL (5) ========================
  {
    id: 'com-01',
    slug: 'signature-gardens-commercial-frontage-kuje',
    title: 'Signature Gardens Commercial Estate Frontage',
    propertyType: 'Commercial',
    transactionType: 'For Sale',
    location: 'Kuje Development Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Mandate Terms on Request',
    areaSqm: 1200,
    status: 'Available',
    approved: true,
    featured: true,
    summary:
      'Dedicated commercial zone within the Signature Gardens development mandate in partnership with Jiba Construction Limited.',
    description:
      'Structured commercial plots and built retail-office modules planned along primary estate frontage to serve growing residential neighbourhoods, banking points, clinics, and daily commerce.',
    features: [
      'High-Visibility Primary Estate Frontage',
      'Developed With Jiba Construction Limited',
      'Suitable for Retail Plazas, Clinics & Offices',
      'Corporate & Cooperative Bulk Options',
    ],
    titleDocument: 'Development Partnership Documentation',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0019_d843b886.jpg',
        alt: 'Multi-unit residential and commercial estate development site preparation',
      },
    ],
  },
  {
    id: 'com-02',
    slug: 'glass-facade-corporate-office-shell-abuja',
    title: 'Glass-Facade Corporate Office Building Shell',
    propertyType: 'Commercial',
    transactionType: 'For Lease',
    location: 'Central Business / Wuye Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Lease Terms on Request',
    areaSqm: 950,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Multi-level contemporary concrete-and-glass commercial frame suitable for corporate headquarters or institutional suites.',
    description:
      'An adaptable corporate commercial shell designed with generous curtain-wall glazing for daylighting, open floor plates, and customizable interior fit-out for corporate occupiers.',
    features: [
      'Full-Height Curtain-Wall Glazing Bays',
      'Flexible Open-Plan Floor Plates',
      'Dedicated Parking Allocation',
      'Available for Corporate Fit-Out Consultation',
    ],
    titleDocument: 'Verified Lease & Mandate Terms',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0025_9cf64ba7.jpg',
        alt: 'Contemporary multi-storey building facade with large architectural glass windows',
      },
    ],
  },
  {
    id: 'com-03',
    slug: 'executive-commercial-corner-building-abuja',
    title: 'Executive Corner Office & Showroom Building',
    propertyType: 'Commercial',
    transactionType: 'For Sale',
    location: 'Maitama / Utako Catchment',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 780,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Two-storey contemporary slate-and-stucco building well-suited to boutique offices, medical practices, or consultancy headquarters.',
    description:
      'Featuring clean modern lines, generous compound parking, and high-visibility corner elevation for service firms, diagnostic clinics, or professional practices.',
    features: [
      'Prominent Two-Storey Corner Elevation',
      'Interlocked Staff & Visitor Forecourt',
      'Clean Private Office Zoning Layout',
      'Direct Inspection & Title Briefing',
    ],
    titleDocument: 'Subject to Independent Legal Verification',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0009_36ec30dd.jpg',
        alt: 'Finished two-storey modern facade with dark stone cladding and paved forecourt',
      },
    ],
  },
  {
    id: 'com-04',
    slug: 'cantilever-steel-commercial-annex-abuja',
    title: 'Steel-Canopy Commercial Showroom & Workspace',
    propertyType: 'Commercial',
    transactionType: 'Joint Venture',
    location: 'Lugbe Commercial Strip',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'JV / Acquisition Brief',
    areaSqm: 840,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Structural concrete and heavy steel canopy commercial structure positioned for retail showroom, bank branch, or service hub.',
    description:
      'Engineered with reinforced structural steel entrance canopies and expansive ground-level floor area, ideal for completion via build-to-suit commercial partnership or outright acquisition.',
    features: [
      'Heavy Structural Steel Entrance Canopy',
      'High-Clearance Ground Floor Volume',
      'Suitability for Build-to-Suit Custom Finish',
      'Structured Advisory & Engineering Support',
    ],
    titleDocument: 'Joint-Venture & Title Pack Available',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0026_28f9e346.jpg',
        alt: 'Structural concrete and steel I-beam canopy construction on site',
      },
    ],
  },
  {
    id: 'com-05',
    slug: 'corporate-business-hub-suite-abuja',
    title: 'Modern Corporate Workspace & Commercial District Brief',
    propertyType: 'Commercial',
    transactionType: 'For Lease',
    location: 'CBD / Airport Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Lease Terms on Request',
    areaSqm: 1400,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Indicative international-standard commercial plaza sourcing mandate for institutional offices and multi-tenant corporate leases.',
    description:
      'Curated through our commercial advisory desk for corporate organizations, NGOs, and international firms seeking secure, landscaped office complexes in Abuja.',
    features: [
      'Architectural Grade Corporate Environment',
      'Landscaped Grounds & Secure Perimeter',
      'Custom Multi-Suite Occupancy Planning',
      'End-to-End Corporate Relocation Advisory',
    ],
    titleDocument: 'Indicative Corporate Mandate Profile',
    images: [
      {
        src: '/images/editorial/hero-utedeco-vision-desktop.webp',
        alt: 'Illustrative architectural vision of contemporary commercial and urban plaza development',
        isIllustrative: true,
      },
    ],
  },

  // ======================== LAND (5) ========================
  {
    id: 'lnd-01',
    slug: 'graded-estate-development-land-kuje',
    title: 'Graded Residential & Estate Development Land — Kuje',
    propertyType: 'Land',
    transactionType: 'For Sale',
    location: 'Kuje Expansion Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 2500,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Accessible cleared and graded development land suitable for private residential estate builds or phased land banking.',
    description:
      'Substantial dry terrain with active road grading works underway in the surrounding corridor, offering strong fundamentals for individual plot buyers, developers, and cooperative societies.',
    features: [
      'Cleared & Road-Graded Access Corridor',
      'Favourable Dry Building Topography',
      'Single Plot or Multi-Plot Consolidation',
      'Independent Surveyor Charting Facilitated',
    ],
    titleDocument: 'Survey & Title Screening Facilitated',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0004_94343717.jpg',
        alt: 'Heavy earthmoving graders opening estate access roads across red-earth land parcel',
      },
    ],
  },
  {
    id: 'lnd-02',
    slug: 'surveyed-development-parcel-abuja',
    title: 'Surveyed Urban Growth Corridor Land Parcel',
    propertyType: 'Land',
    transactionType: 'For Sale',
    location: 'Lugbe / Airport Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 1000,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Boundary-surveyed 1,000 sqm parcel tailored for private residence construction or medium-term capital appreciation.',
    description:
      'Directly accessible from Airport Road growth districts with visible perimeter clearing and documented survey beacons checked on site.',
    features: [
      '1,000 sqm Standard Development Footprint',
      'Verified Physical Survey Markers',
      'Proximity to Emerging Residential Estates',
      'Legal Search Coordination Supported',
    ],
    titleDocument: 'Coordinates Ready for Registry Search',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0006_0b39c4f9.jpg',
        alt: 'Registered survey team taking boundary measurements across cleared land parcel',
      },
    ],
  },
  {
    id: 'lnd-03',
    slug: 'joint-venture-hectare-land-parcel-abuja',
    title: 'Joint-Venture Bulk Estate Land Mandate',
    propertyType: 'Land',
    transactionType: 'Joint Venture',
    location: 'FCT Growth Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Joint Venture Terms',
    areaSqm: 10000,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Bulk acreage parcel structured for co-development partnerships between landowners, institutional funds, and Utedeco Global.',
    description:
      'Open to vetted capital partners, cooperative organizations, and infrastructure contractors seeking collaborative residential or mixed-use estate development.',
    features: [
      '1 Hectare+ Scalable Estate Footprint',
      'Co-Development & Equity Structuring Ready',
      'Feasibility & Engineering Assessment Included',
      'Transparent Written JV Governance',
    ],
    titleDocument: 'Landowner Documentation Under Review',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0002_1a6dedb2.jpg',
        alt: 'Landowners and development advisors inspecting cleared bulk estate land parcel',
      },
    ],
  },
  {
    id: 'lnd-04',
    slug: 'highland-residential-layout-plots-abuja',
    title: 'Highland Residential Layout Serviced Plots',
    propertyType: 'Land',
    transactionType: 'For Sale',
    location: 'Karsana / Kubwa Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 650,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Elevated terrain plots offering solid natural drainage and panoramic corridor views for bespoke residential architecture.',
    description:
      'Positioned on solid elevated ground with opened access corridors, well-suited for diaspora buyers and families planning custom contemporary duplex homes.',
    features: [
      'Solid Elevated Non-Waterlogged Terrain',
      '650 sqm Individual Residential Plots',
      'Opened Red-Earth & Graded Road Network',
      'Full Design-Build Support Available',
    ],
    titleDocument: 'Survey & Allocation Briefing Available',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0000_ed6e7d23.jpg',
        alt: 'Engineers walking cleared highland development land parcel with elevated terrain',
      },
    ],
  },
  {
    id: 'lnd-05',
    slug: 'perimeter-cleared-commercial-land-abuja',
    title: 'Accessible Corridor Commercial Land Allocation',
    propertyType: 'Land',
    transactionType: 'For Sale',
    location: 'Airport Road / Idu Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 3200,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Cleared frontage parcel appraised for commercial plaza, educational facility, or institutional development.',
    description:
      'Strategically evaluated for visibility and road access, making it suitable for commercial developers, cooperatives, or long-term institutional land holding.',
    features: [
      '3,200 sqm Commercial-Scale Footprint',
      'Direct Access to Primary Corridor',
      'Topographical & Access Appraisal Done',
      'Available for Outright or Phased Mandate',
    ],
    titleDocument: 'Independent Title Check Facilitated',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0003_fb3205b8.jpg',
        alt: 'Advisory team assessing cleared road-front land parcel topography',
      },
    ],
  },

  // ======================== MIXED-USE (5) ========================
  {
    id: 'mix-01',
    slug: 'multi-storey-mixed-use-frame-abuja',
    title: 'Multi-Storey Mixed-Use Commercial & Residential Block',
    propertyType: 'Mixed-Use',
    transactionType: 'Joint Venture',
    location: 'Jabi / Wuye Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'JV / Mandate Terms',
    areaSqm: 1500,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Substantial reinforced-concrete multi-level structure accommodating ground-floor retail below upper residential or office suites.',
    description:
      'An ongoing structural shell offering rapid time-to-completion for institutional investors or co-developers aiming to deploy ground commercial revenue alongside upper-floor rental units.',
    features: [
      'Multi-Floor Reinforced Concrete Frame',
      'Ground-Floor Retail + Upper Residential Zoning',
      'Reduced Lead Time via Existing Superstructure',
      'Stage Completion Engineering Support',
    ],
    titleDocument: 'Structured JV Dossier on Enquiry',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0017_b7fd5960.jpg',
        alt: 'Multi-storey reinforced concrete mixed-use structure under construction',
      },
    ],
  },
  {
    id: 'mix-02',
    slug: 'modern-live-work-corner-development-abuja',
    title: 'Contemporary Live-Work Mixed-Use Residence',
    propertyType: 'Mixed-Use',
    transactionType: 'For Sale',
    location: 'Gwarinpa / Utako Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 580,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Finished contemporary multi-level structure adaptable as ground executive offices paired with private residential quarters above.',
    description:
      'Designed with sleek cantilevered balconies and clear spatial separation between visitor reception levels and private upper-storey suites.',
    features: [
      'Dual Ground Office & Upper Living Zoning',
      'Modern Cantilevered Balconies & Wood Soffits',
      'Secure Compound Parking',
      'Turnkey Acquisition Ready',
    ],
    titleDocument: 'Title Documents Reviewed on Inspection',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0008_4108ac32.jpg',
        alt: 'Contemporary architectural building exterior with wood soffits and balcony glazing',
      },
    ],
  },
  {
    id: 'mix-03',
    slug: 'contemporary-mixed-terrace-cluster-abuja',
    title: 'Integrated Mixed Terrace & Retail Pavilion Mandate',
    propertyType: 'Mixed-Use',
    transactionType: 'Joint Venture',
    location: 'Katampe / Mabushi Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'JV / Investment Brief',
    areaSqm: 2200,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Structural block cluster structured for blended short-let hospitality, boutique retail, and executive residential leases.',
    description:
      'Multi-bay reinforced concrete frame providing flexibility for mixed rental streams—ideal for corporate cooperatives or institutional investors targeting diversified yield.',
    features: [
      'Adaptable Hospitality & Retail Configuration',
      'Reinforced Structural Frame & Terrace Decks',
      'High-Demand Central Abuja Catchment',
      'Full Development Management Available',
    ],
    titleDocument: 'Investment & Legal Brief Available',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0018_36a193cd.jpg',
        alt: 'Reinforced concrete mixed-use shell with terrace decks and scaffolding',
      },
    ],
  },
  {
    id: 'mix-04',
    slug: 'signature-neighbourhood-mixed-precinct-kuje',
    title: 'Integrated Neighbourhood Mixed-Use Precinct',
    propertyType: 'Mixed-Use',
    transactionType: 'For Sale',
    location: 'Kuje / Lugbe Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 3500,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Indicative master-planned community precinct uniting residential family housing, paved boulevards, and neighbourhood retail nodes.',
    description:
      'Structured around walkable estate planning standards—combining family residences, convenience retail, green public zones, and durable internal road infrastructure.',
    features: [
      'Master-Planned Residential & Retail Mix',
      'Paved Internal Roads & Green Walkways',
      'Cooperative & Bulk Investor Allocation',
      'Phased Infrastructure Delivery Schedule',
    ],
    titleDocument: 'Indicative Precinct Development Brief',
    images: [
      {
        src: '/images/editorial/vision-community-impact-desktop.webp',
        alt: 'Illustrative master-planned residential and commercial Nigerian community with paved roads',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'mix-05',
    slug: 'dual-access-retail-apartment-build-abuja',
    title: 'Dual-Access Retail & Executive Apartment Shell',
    propertyType: 'Mixed-Use',
    transactionType: 'For Sale',
    location: 'Apo / Gudu Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 900,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Active concrete-frame structure suitable for ground-floor pharmacy/showroom space with executive rental flats overhead.',
    description:
      'Strategically framed for multi-tenant occupancy in a busy residential-commercial catchment, enabling customizable interior partitioning prior to completion.',
    features: [
      'Ground Commercial Frontage + Upper Flats',
      'Customizable Partition Floor Plans',
      'Strong Urban Tenant Catchment',
      'Completion Contracting Support Available',
    ],
    titleDocument: 'Full Inspection & Document Review',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0023_ca8fc13f.jpg',
        alt: 'Multi-storey concrete residential and commercial building shell under scaffolding',
      },
    ],
  },

  // ======================== INDUSTRIAL (5) ========================
  {
    id: 'ind-01',
    slug: 'solar-equipped-logistics-warehouse-idu',
    title: 'Modern Logistics & Cold-Chain Distribution Facility',
    propertyType: 'Industrial',
    transactionType: 'For Lease',
    location: 'Idu Industrial Layout',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Lease Terms on Request',
    areaSqm: 4500,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Indicative light-industrial warehouse and logistics hub featuring loading docks, wide truck turning aprons, and solar roof capacity.',
    description:
      'Designed for FMCG distributors, pharmaceutical logistics, and regional supply-chain operators requiring paved heavy-vehicle yards, high bay clearance, and integrated administrative offices.',
    features: [
      'Dedicated Loading Bays & Heavy Truck Yard',
      'Integrated Two-Storey Office Wing',
      'Solar-Ready Roof Architecture',
      'Gated Industrial Perimeter Security',
    ],
    titleDocument: 'Indicative Industrial Sourcing Mandate',
    images: [
      {
        src: '/images/editorial/industrial-logistics-park-desktop.webp',
        alt: 'Illustrative modern logistics warehouse and industrial distribution yard with solar roof arrays',
        isIllustrative: true,
      },
    ],
  },
  {
    id: 'ind-02',
    slug: 'light-industrial-fabrication-yard-abuja',
    title: 'Steel-Portal Light Industrial Workshop & Yard',
    propertyType: 'Industrial',
    transactionType: 'For Sale',
    location: 'Idu / Dei-Dei Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 2800,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Heavy steel-and-masonry structural bay suited to building material warehousing, aluminium fabrication, or equipment staging.',
    description:
      'Offers robust concrete slab capacity, structural steel overhang canopies for all-weather loading, and clear vehicle access to Abuja arterial highways.',
    features: [
      'Structural Steel Covered Loading Canopy',
      'High-Load Reinforced Slab & Masonry Bays',
      'Arterial Road Logistics Access',
      'Custom Fit-Out Engineering Support',
    ],
    titleDocument: 'Survey & Inspection Upon Mandate',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0020_7bb71a3e.jpg',
        alt: 'Heavy structural concrete and wide steel canopy bay during build',
      },
    ],
  },
  {
    id: 'ind-03',
    slug: 'graded-industrial-staging-land-abuja',
    title: 'Cleared Industrial & Equipment Staging Land Parcel',
    propertyType: 'Industrial',
    transactionType: 'For Sale',
    location: 'Gwagwalada / Idu Corridor',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Price Upon Enquiry',
    areaSqm: 6500,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Expansive cleared and graded site suited to fleet depots, precast yards, construction logistics, or modular warehousing.',
    description:
      'Wide open terrain with active earthmoving grading completed, accommodating heavy machinery movement, container storage, or build-to-suit warehouse development.',
    features: [
      '6,500 sqm Expansive Flat Industrial Grade',
      'Heavy-Vehicle Access Road Clearance',
      'Ideal for Fleet, Precast, or Warehouse Build',
      'Available for Sale or Build-to-Suit JV',
    ],
    titleDocument: 'Independent Title Search Facilitated',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0004_94343717.jpg',
        alt: 'Cleared industrial corridor with heavy earthmoving machinery preparing level ground',
      },
    ],
  },
  {
    id: 'ind-04',
    slug: 'commercial-processing-assembly-complex-abuja',
    title: 'Modular Processing & Agro-Industrial Land Brief',
    propertyType: 'Industrial',
    transactionType: 'Joint Venture',
    location: 'Kuje / Kwali Growth Axis',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'JV / Custom Mandate',
    areaSqm: 8000,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Bulky industrial-scale land brief structured for agro-processing, clean assembly, or institutional storage facilities.',
    description:
      'Combines expansive dry land topography with strategic corridor connectivity toward southern and central Nigerian distribution routes.',
    features: [
      '8,000 sqm Expandable Industrial Plot',
      'Dry Firm Soil Requiring Minimal Piling',
      'Build-to-Suit Construction Partnership Option',
      'Institutional & Cooperative Enquiry Ready',
    ],
    titleDocument: 'Joint-Venture Screening Pack Available',
    images: [
      {
        src: '/assets/aistudio/IMG-20261129-WA0001_6a15475c.jpg',
        alt: 'Technical team inspecting broad cleared red-earth corridor for industrial layout',
      },
    ],
  },
  {
    id: 'ind-05',
    slug: 'regional-storage-depot-pavilion-abuja',
    title: 'Regional Supply Depot & Utility Hub Mandate',
    propertyType: 'Industrial',
    transactionType: 'For Lease',
    location: 'Kuchiyako / Airport Industrial Zone',
    city: 'Abuja',
    state: 'FCT',
    priceDisplay: 'Lease / Build-to-Suit',
    areaSqm: 3800,
    status: 'Available',
    approved: true,
    featured: false,
    summary:
      'Indicative industrial depot mandate tailored for regional logistics operators, solar micro-grid hubs, and fleet servicing centres.',
    description:
      'Developed or sourced to meet strict corporate health, safety, and logistics access standards with wide paved manoeuvring aprons and solar readiness.',
    features: [
      'Wide Concrete Vehicle Apron',
      'Separate Administrative & Dispatch Offices',
      'High-Security Perimeter Wall Specification',
      'Corporate Sourcing & Turnkey Build Option',
    ],
    titleDocument: 'Indicative Industrial Build Mandate',
    images: [
      {
        src: '/images/editorial/industrial-logistics-park-desktop.webp',
        alt: 'Illustrative clean industrial warehouse depot with solar panels and truck bays',
        isIllustrative: true,
      },
    ],
  },
]

export function getApprovedProperties(): PropertyListing[] {
  return VERIFIED_PROPERTIES.filter((property) => property.approved)
}

export function getPropertyBySlug(slug: string): PropertyListing | undefined {
  return VERIFIED_PROPERTIES.find((property) => property.approved && property.slug === slug)
}

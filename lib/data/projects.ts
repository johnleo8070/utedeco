export const PROJECT_CATEGORIES = [
  'All Projects',
  'Residential Developments',
  'Commercial Projects',
  'Construction & Infrastructure',
  'Interior Design',
  'Exterior Design',
  'Ongoing Projects',
] as const

export type ProjectCategory = Exclude<(typeof PROJECT_CATEGORIES)[number], 'All Projects'>

export interface ProjectItem {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  location: string
  status: 'Ongoing' | 'Completed' | 'Planning'
  published: boolean
  summary: string
  scope: string[]
  image?: {
    src: string
    alt: string
    isIllustrative?: boolean
  }
}

// Intentionally empty until UTEDECO management supplies verified project records and photography.
export const VERIFIED_PROJECTS: ProjectItem[] = []

export function getPublishedProjects(): ProjectItem[] {
  return VERIFIED_PROJECTS.filter((project) => project.published)
}

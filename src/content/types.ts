export interface LinkItem {
  label: string
  href: string
  detail?: string
}

export interface Detail {
  term: string
  lines: string[]
}

export interface Fact {
  label: string
  value: string
}

export interface Education {
  title: string
  qualification: string
  facts: Fact[]
}

export interface Job {
  fileName: string
  company: string
  role: string
  website: LinkItem
  paragraphs: string[]
  exposureTitle: string
  exposure: Fact[]
}

export interface Project {
  fileName: string
  title: string
  subtitle: string
  image: { src: string; alt: string; width: number; height: number }
  paragraphs: string[]
  technologies: string[]
}

export interface PanelContent {
  title: string
  paragraphs: string[]
}

export interface DetailedPanelContent extends PanelContent {
  details: Detail[]
}

export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
}

export interface Profile {
  name: string
  monogram: string
  resume: string
  email: string
  linkedin: string
  tagline: string
  introduction: string
  degree: string
  university: string
  expectedGraduation: string
  portrait?: ImageAsset & {
    placement: 'intro' | 'about' | 'both'
    focalPoint: string
  }
}

export type Evidence = {
  kind: 'requirement' | 'simulation' | 'physical observation' | 'proposed verification'
  description: string
}

export type Figure = {
  caption: string
} & (
  | { kind: 'image'; image: ImageAsset }
  | { kind: 'video'; src: string; poster: ImageAsset; transcript: string; captions?: string }
  | { kind: 'model'; src: string; fallback: ImageAsset }
)

interface PortfolioEntry {
  slug: string
  title: string
  summary: string
  discipline: string
  role?: string
  dates?: string
  tools: string[]
  contributions: string[]
  sections?: { heading: string; body: string; evidence?: Evidence[]; figures?: Figure[] }[]
  related?: string[]
}

export interface Project extends PortfolioEntry {
  status?: 'in progress' | 'completed'
  preview?: Figure
}

export interface Experience extends PortfolioEntry {
  employer: string
}

export type PortfolioProject = {
  title: string
  date?: string
  description: string
  stack: string
  imageSrc?: string
  imageAlt?: string
  previewMotion?: 'letter' | 'route'
  githubUrl: string
  devpostUrl: string
  projectUrl: string
}

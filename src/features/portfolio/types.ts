export type ProjectSlide =
  | { youtubeId: string }
  | { imageSrc: string, imageAlt: string, thumbnailSrc?: string }

export type PortfolioProject = {
  title: string
  date?: string
  description: string
  stack: string
  imageSrc?: string
  imageAlt?: string
  gallery?: ProjectSlide[]
  previewVideo?: string
  githubUrl: string
  devpostUrl: string
  projectUrl: string
}

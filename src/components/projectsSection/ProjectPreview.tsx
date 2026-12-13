import Image from 'next/image'
import { useState } from 'react'
import PreviewMotion from './PreviewMotion'
import ProjectClip from './ProjectClip'
import type { PortfolioProject } from '@/features/portfolio/types'

// Set to false to restore the original letter, route and screenshot zoom effects.
const videoPreviewsEnabled = true

type PreviewProps = {
  project: PortfolioProject
  active?: boolean
  onOpen?: () => void
}

export default function ProjectPreview({ project, active = false, onOpen }: PreviewProps) {
  const [failed, setFailed] = useState(false)

  if (!project.imageSrc || failed) {
    return (
      <div className="project-preview project-placeholder">
        {failed ? 'Preview unavailable' : 'In development'}
      </div>
    )
  }

  const image = (
    <Image
      src={project.imageSrc}
      alt={project.imageAlt || `${project.title} preview`}
      fill
      unoptimized
      className="project-image"
      onError={() => setFailed(true)}
    />
  )

  if (!onOpen) return <div className="project-preview">{image}</div>

  return (
    <a
      href={project.imageSrc}
      data-depth
      className="project-preview"
      aria-label={`Enlarge ${project.title} preview`}
      aria-haspopup="dialog"
      onClick={event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        onOpen()
      }}
    >
      <span className="image-surface">
        {image}
        {videoPreviewsEnabled && project.previewVideo
          ? <ProjectClip src={project.previewVideo} active={active} />
          : project.previewMotion && <PreviewMotion effect={project.previewMotion} />}
        <span className="expand" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 4H4v5M15 4h5v5M4 15v5h5m6 0h5v-5" />
          </svg>
        </span>
      </span>
    </a>
  )
}

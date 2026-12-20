import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import Arrow from '@/components/shared/Arrow'
import CloseButton from '@/components/shared/CloseButton'
import type { PortfolioProject, ProjectSlide } from '@/features/portfolio/types'
import ProjectLinks from './ProjectLinks'
import ProjectPreview from './ProjectPreview'

type GalleryProps = {
  project: PortfolioProject
  onClose: () => void
}

// Load YouTube only on Play. Switching slides unmounts the player and stops its audio.
function YouTubeDemo({ project, id }: { project: PortfolioProject, id: string }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        title={`${project.title} demo on YouTube`}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        allow="autoplay; encrypted-media; picture-in-picture"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    )
  }

  return (
    <button
      type="button"
      className="preview-play"
      aria-label={`Play ${project.title} demo on YouTube`}
      onClick={event => {
        // Keep Escape and gallery shortcuts available. Tab enters the embedded player.
        event.currentTarget.parentElement?.focus({ preventScroll: true })
        setPlaying(true)
      }}
    >
      {project.imageSrc && <Image src={project.imageSrc} fill unoptimized alt="" />}
      <svg aria-hidden="true" viewBox="0 0 72 50">
        <rect width="72" height="50" rx="12" fill="#f03" />
        <path d="M29 14v22l19-11Z" fill="white" />
      </svg>
    </button>
  )
}

export default function ProjectGallery({ project, onClose }: GalleryProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const currentThumb = useRef<HTMLButtonElement>(null)
  const swipe = useRef<{ x: number, y: number } | null>(null)
  const [index, setIndex] = useState(0)
  const slides: ProjectSlide[] = project.gallery?.length ? project.gallery : [
    { imageSrc: project.imageSrc ?? '', imageAlt: project.imageAlt ?? project.title }
  ]
  const slide = slides[index]
  const multiple = slides.length > 1

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    const thumb = currentThumb.current
    if (!thumb) return
    if (thumb.parentElement?.contains(document.activeElement)) thumb.focus({ preventScroll: true })
    thumb.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' })
  }, [index])

  function step(direction: number) {
    setIndex(current => (current + direction + slides.length) % slides.length)
  }

  return (
    <dialog
      ref={dialog}
      className="preview-dialog"
      aria-labelledby="preview-title"
      onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      onKeyDown={event => {
        if (!multiple || event.altKey || event.ctrlKey || event.metaKey) return
        if (event.key === 'ArrowLeft') step(-1)
        else if (event.key === 'ArrowRight') step(1)
        else if (event.key === 'Home') setIndex(0)
        else if (event.key === 'End') setIndex(slides.length - 1)
        else return
        event.preventDefault()
      }}
    >
      <CloseButton label="Close preview" />
      <div className="preview-content">
        <div className="preview-heading">
          <h3 id="preview-title" className="preview-title">{project.title}</h3>
          {'youtubeId' in slide && (
            <a
              className="youtube-link"
              href={`https://www.youtube.com/watch?v=${slide.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube <Arrow direction="up-right" />
            </a>
          )}
        </div>
        <div
          className="preview-frame"
          tabIndex={-1}
          data-multiple={multiple}
          onPointerDown={event => {
            swipe.current = multiple && event.pointerType === 'touch' && event.isPrimary
              ? { x: event.clientX, y: event.clientY }
              : null
          }}
          onPointerCancel={() => { swipe.current = null }}
          onPointerUp={event => {
            const start = swipe.current
            swipe.current = null
            if (!start) return
            const dx = event.clientX - start.x
            const dy = event.clientY - start.y
            if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step(dx > 0 ? -1 : 1)
          }}
        >
          {'youtubeId' in slide ? (
            <YouTubeDemo key={slide.youtubeId} project={project} id={slide.youtubeId} />
          ) : (
            <ProjectPreview key={slide.imageSrc} project={{ ...project, ...slide }} />
          )}
        </div>
        {multiple && (
          <div className="preview-thumbnails" role="group" aria-label="Gallery slides">
            {slides.map((item, position) => {
              const video = 'youtubeId' in item
              const label = video ? 'Video demo' : item.imageAlt
              const current = position === index
              return (
                <button
                  type="button"
                  key={video ? item.youtubeId : item.imageSrc}
                  ref={current ? currentThumb : null}
                  aria-label={`Show slide ${position + 1}, ${label}`}
                  aria-current={current ? 'true' : undefined}
                  tabIndex={current ? 0 : -1}
                  title={label}
                  onClick={() => setIndex(position)}
                >
                  {video ? (
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M6 3v18l15-9Z" /></svg>
                  ) : (
                    <Image src={item.thumbnailSrc ?? item.imageSrc} fill unoptimized alt="" />
                  )}
                </button>
              )
            })}
          </div>
        )}
        <div className="preview-controls">
          <ProjectLinks project={project} />
          {multiple && (
            <div className="preview-pagination">
              <button type="button" className="icon-button" aria-label="Previous slide" onClick={() => step(-1)}><Arrow direction="left" /></button>
              <span aria-live="polite" aria-atomic="true">{index + 1} / {slides.length}</span>
              <button type="button" className="icon-button" aria-label="Next slide" onClick={() => step(1)}><Arrow /></button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  )
}

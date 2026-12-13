'use client'

import { useRef, useState } from 'react'
import Arrow from '@/components/shared/Arrow'
import CloseButton from '@/components/shared/CloseButton'
import { Piece } from '@/components/shared/PixelBlocks'
import { projects } from '@/content/projects'
import type { PortfolioProject } from '@/features/portfolio/types'
import ProjectPreview from './ProjectPreview'
import './Projects.css'

function ProjectLinks({ project }: { project: PortfolioProject }) {
  const links = [
    { label: 'Live demo', href: project.projectUrl },
    { label: 'GitHub', href: project.githubUrl },
    { label: 'Devpost', href: project.devpostUrl },
  ]

  return (
    <div className="project-links">
      {links.map(({ label, href }) => href && (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} for ${project.title} (opens in a new tab)`}
        >
          {label} <Arrow direction="up-right" />
        </a>
      ))}
    </div>
  )
}

export default function Projects() {
  const [list, setList] = useState(false)
  const [active, setActive] = useState<PortfolioProject | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, setSelected] = useState<PortfolioProject | null>(null)
  const [index, setIndex] = useState(0)
  const swipe = useRef<{ x: number; y: number } | null>(null)
  const images = selected ? [{ imageSrc: selected.imageSrc, imageAlt: selected.imageAlt }, ...(selected.additionalImages ?? [])] : []

  function leave(project: PortfolioProject) {
    setActive(current => current === project ? null : current)
  }

  function showPreview(project: PortfolioProject) {
    setSelected(project)
    setIndex(0)
    swipe.current = null
    dialog.current?.showModal()
  }

  function step(direction: number) {
    if (images.length < 2) return
    setIndex(current => (current + direction + images.length) % images.length)
  }

  return (
    <section id="projects" className="page-width projects-section" aria-labelledby="projects-title">
      <div className="projects-heading">
        <h2 id="projects-title" className="section-title"><Piece shape="t" />Projects</h2>
        <div className="view-switch" role="group" aria-label="Project layout">
          <button className="icon-button" type="button" aria-label="Grid view" title="Grid view" aria-pressed={!list} onClick={() => setList(false)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
          </button>
          <button className="icon-button" type="button" aria-label="List view" title="List view" aria-pressed={list} onClick={() => setList(true)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h1m0 6H3m0 6h1M9 6h12M9 12h12M9 18h12" /></svg>
          </button>
        </div>
      </div>
      <div className="project-grid" data-view={list ? 'list' : 'grid'}>
        {projects.map(project => (
          <article
            key={project.title}
            className="project-card"
            id={project.title.toLowerCase().replaceAll(/\s+/g, '-')}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setActive(project) }}
            onPointerLeave={event => { if (event.pointerType === 'mouse') leave(project) }}
            onFocus={event => { if (event.target.matches(':focus-visible')) setActive(project) }}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) leave(project)
            }}
          >
            <ProjectPreview project={project} active={!selected && active === project} onOpen={() => showPreview(project)} />
            <div className="project-body">
              {project.date && <p className="project-date">{project.date}</p>}
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <p className="project-stack">{project.stack}</p>
              <ProjectLinks project={project} />
            </div>
          </article>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="preview-dialog"
        aria-labelledby="preview-title"
        onClose={() => setSelected(null)}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft') step(-1)
          if (event.key === 'ArrowRight') step(1)
        }}
      >
        <CloseButton label="Close preview" />
        {selected && (
          <div className="preview-content">
            <h3 id="preview-title" className="preview-title">{selected.title}</h3>
            <div
              className="preview-frame" data-multiple={images.length > 1}
              onPointerDown={event => {
                swipe.current = images.length > 1 && event.pointerType === 'touch' && event.isPrimary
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
              <ProjectPreview key={index} project={{ ...selected, ...images[index] }} />
            </div>
            <div className="preview-controls">
              <ProjectLinks project={selected} />
              {images.length > 1 && (
                <div className="preview-pagination">
                  <button type="button" className="icon-button" aria-label="Previous image" onClick={() => step(-1)}><Arrow direction="left" /></button>
                  <span aria-live="polite">{index + 1} / {images.length}</span>
                  <button type="button" className="icon-button" aria-label="Next image" onClick={() => step(1)}><Arrow /></button>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}

'use client'

import { useState } from 'react'
import { Piece } from '@/components/shared/PixelBlocks'
import { projects } from '@/content/projects'
import type { PortfolioProject } from '@/features/portfolio/types'
import ProjectGallery from './ProjectGallery'
import ProjectLinks from './ProjectLinks'
import ProjectPreview from './ProjectPreview'
import './Projects.css'

export default function Projects() {
  const [list, setList] = useState(false)
  const [active, setActive] = useState<PortfolioProject | null>(null)
  const [selected, setSelected] = useState<PortfolioProject | null>(null)

  function activate(project: PortfolioProject) {
    // Closing the dialog restores focus and pointer events to the card beneath it.
    if (!selected && project.previewVideo) setActive(project)
  }

  function leave(project: PortfolioProject) {
    setActive(current => current === project ? null : current)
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
            data-gallery={project.gallery ? '' : undefined}
            onClick={event => {
              if (!project.gallery || (event.target as Element).closest('a') || window.getSelection()?.isCollapsed === false) return
              setSelected(project)
            }}
            onPointerEnter={event => { if (event.pointerType === 'mouse') activate(project) }}
            onPointerLeave={event => { if (event.pointerType === 'mouse') leave(project) }}
            onFocus={event => { if (event.target.matches(':focus-visible')) activate(project) }}
            onBlur={event => {
              if (!event.currentTarget.contains(event.relatedTarget)) leave(project)
            }}
          >
            <ProjectPreview project={project} active={!selected && active === project} onOpen={() => setSelected(project)} />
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
      {selected && <ProjectGallery project={selected} onClose={() => {
        setActive(null)
        setSelected(null)
      }} />}
    </section>
  )
}

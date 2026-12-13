'use client'

import { useEffect, useRef, useState } from 'react'
import { siteContent } from '@/content/site'
import Arrow from './Arrow'
import MotionControl from './MotionControl'
import { PixelMark } from './PixelBlocks'

function toggleTheme() {
  const root = document.documentElement
  const theme = root.dataset.theme === 'light' ? 'dark' : 'light'
  root.dataset.theme = theme
  try { localStorage.setItem('portfolio:theme', theme) } catch { /* Private browsing. */ }
}

export default function SiteHeader() {
  const { header, hero } = siteContent
  const start = useRef<HTMLDivElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting))
    if (start.current) observer.observe(start.current)
    return () => observer.disconnect()
  }, [])

  // Some touch browsers leave focus on the page when a button is tapped.
  useEffect(() => {
    if (!open) return
    const header = menu.current?.closest('header')
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !header?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  return (
    <>
      <div ref={start} className="page-start" aria-hidden="true" />
      <header
        className="site-header"
        data-scrolled={scrolled}
        data-open={open}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false) }}
        onKeyDown={event => {
          if (open && event.key === 'Escape') {
            setOpen(false)
            menu.current?.focus()
          }
        }}
      >
        <div className="page-width header-inner">
          <a href="#top" aria-label={header.homeLabel} className="wordmark" onClick={() => setOpen(false)}>
            <PixelMark />
            <span className="brand-name">{header.brand}</span>
          </a>
          <div className="header-actions">
            <MotionControl />
            <button className="icon-button theme-toggle" aria-label="Switch color theme" title="Switch color theme" onClick={toggleTheme}>
              <svg className="sun" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4.4" />
                <path d="M12 1.5V4m0 16v2.5M1.5 12H4m16 0h2.5M4.5 4.5l1.8 1.8m11.4 11.4 1.8 1.8m0-15-1.8 1.8M6.3 17.7l-1.8 1.8" />
              </svg>
              <svg className="moon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.9 14A9 9 0 1 1 10 3.1 7 7 0 0 0 20.9 14Z" />
              </svg>
            </button>
            <a href={hero.resumeHref} target="_blank" rel="noopener noreferrer" className="button button-outline resume-link">
              Resume <Arrow direction="up-right" />
            </a>
            <button
              className="icon-button menu-toggle"
              ref={menu}
              aria-label="Navigation menu"
              aria-expanded={open}
              aria-controls="site-nav"
              onClick={() => setOpen(!open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={open ? 'M5 5l14 14M19 5 5 19' : 'M3 8h18M3 16h18'} />
              </svg>
            </button>
          </div>
          <nav id="site-nav" aria-label={header.navigationLabel} className="site-nav">
            {header.navigation.map(({ label, href }) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}

'use client'

import { useEffect, useSyncExternalStore } from 'react'
import './Motion.css'

// The initial preference is already on the root element before hydration.
function subscribeToMotion(notify: () => void) {
  const observer = new MutationObserver(notify)
  observer.observe(document.documentElement, { attributeFilter: ['data-motion'] })
  return () => observer.disconnect()
}

const isPaused = () => document.documentElement.dataset.motion === 'off'
const serverPaused = () => false

// Update only the surface under the pointer. There is no idle animation loop or React render per move.
function trackPointer() {
  let active: HTMLElement | null = null
  let frame = 0

  function reset() {
    cancelAnimationFrame(frame)
    active?.style.removeProperty('--dx')
    active?.style.removeProperty('--dy')
    active = null
  }

  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return
    const surface = event.target.closest<HTMLElement>('[data-depth]')
    if (active !== surface) reset()
    if (!surface) return
    active = surface

    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => {
      const { left, top, width, height } = surface.getBoundingClientRect()
      if (!width || !height) return
      surface.style.setProperty('--dx', (2 * (event.clientX - left) / width - 1).toFixed(3))
      surface.style.setProperty('--dy', (2 * (event.clientY - top) / height - 1).toFixed(3))
    })
  }

  document.addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerleave', reset)
  window.addEventListener('blur', reset)
  return () => {
    reset()
    document.removeEventListener('pointermove', move)
    document.removeEventListener('pointerleave', reset)
    window.removeEventListener('blur', reset)
  }
}

export default function MotionControl() {
  const paused = useSyncExternalStore(subscribeToMotion, isPaused, serverPaused)

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.toggleAttribute('data-in-view', entry.isIntersecting)
    })
    document.querySelectorAll('[data-ambient]').forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (paused) return
    const mouse = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    let stop: (() => void) | undefined
    function sync() {
      stop?.()
      stop = mouse.matches ? trackPointer() : undefined
    }
    sync()
    mouse.addEventListener('change', sync)
    return () => {
      stop?.()
      mouse.removeEventListener('change', sync)
    }
  }, [paused])

  function toggle() {
    const motion = paused ? 'on' : 'off'
    document.documentElement.dataset.motion = motion
    try { localStorage.setItem('portfolio:motion', motion) } catch { /* Storage is optional. */ }
  }

  const label = paused ? 'Resume animations' : 'Pause animations'
  return (
    <button className="icon-button motion-toggle" type="button" onClick={toggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9.25" />
        {paused ? <path d="m10 8 6 4-6 4Z" /> : <path d="M10 9v6m4-6v6" />}
      </svg>
    </button>
  )
}

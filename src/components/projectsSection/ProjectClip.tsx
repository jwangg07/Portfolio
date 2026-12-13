import { useEffect, useRef } from 'react'

type ClipProps = {
  src: string
  active: boolean
}

export default function ProjectClip({ src, active }: ClipProps) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!active || !video) return

    let inView = false
    let timer: number

    const release = () => {
      if (!video.paused) return
      video.removeAttribute('src')
      video.load()
    }

    const stop = () => {
      window.clearTimeout(timer)
      if (!video.hasAttribute('src')) return
      video.pause()
      video.removeAttribute('data-playing')
      // Retain the last frame only while it fades back to the screenshot.
      const [fade] = video.getAnimations()
      if (fade) fade.finished.then(release, release)
      else release()
    }

    const sync = () => {
      if (!inView || document.hidden) {
        stop()
        return
      }

      // Skip cards the pointer just crosses. Keep the screenshot until playback succeeds.
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        video.src = src
        video.play().catch(() => { /* Interrupted or blocked playback leaves the screenshot in place. */ })
      }, 75)
    }

    // CSS also hides the clip for reduced motion, paused animations and square list thumbnails.
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    observer.observe(video)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      stop()
    }
  }, [active, src])

  return (
    <video
      ref={ref}
      className="project-clip"
      aria-hidden="true"
      muted
      playsInline
      loop
      preload="none"
      disablePictureInPicture
      onPlaying={event => event.currentTarget.toggleAttribute('data-playing', !event.currentTarget.paused)}
      onError={event => event.currentTarget.removeAttribute('data-playing')}
    />
  )
}

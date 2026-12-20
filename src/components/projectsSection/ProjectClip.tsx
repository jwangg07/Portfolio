import { useEffect, useRef } from 'react'

export default function ProjectClip({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    let started = false
    let inView = false
    let timer: number

    const stop = () => {
      window.clearTimeout(timer)
      if (!video.hasAttribute('src')) return
      video.removeAttribute('data-playing')
      video.pause()
      video.removeAttribute('src')
      video.load()
    }

    const sync = () => {
      if (!inView || document.hidden) {
        stop()
        return
      }

      // One attempt per hover, even if the tab or card becomes visible again.
      if (started) return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        started = true
        video.src = src
        video.play().catch(stop)
      }, 75)
    }

    // CSS also hides the clip for reduced motion, paused animations and square list thumbnails.
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    })
    video.addEventListener('ended', stop)
    video.addEventListener('error', stop)
    observer.observe(video)
    document.addEventListener('visibilitychange', sync)
    return () => {
      video.removeEventListener('ended', stop)
      video.removeEventListener('error', stop)
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      stop()
    }
  }, [src])

  return (
    <video
      ref={ref}
      className="project-clip"
      aria-hidden="true"
      muted
      playsInline
      preload="none"
      disablePictureInPicture
      onPlaying={event => event.currentTarget.toggleAttribute('data-playing', !event.currentTarget.paused)}
    />
  )
}

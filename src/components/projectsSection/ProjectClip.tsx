import { useEffect, useRef } from 'react'

export default function ProjectClip({ src, active }: { src: string, active: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const fading = useRef<Promise<void> | null>(null)

  useEffect(() => {
    const video = ref.current
    if (!active || !video) return

    let state: 'idle' | 'started' | 'stopped' = 'idle'
    let inView = false
    let timer: number

    const release = () => {
      video.removeAttribute('src')
      video.load()
    }

    const stop = () => {
      window.clearTimeout(timer)
      if (state !== 'started') return
      state = 'stopped'
      video.removeAttribute('data-playing')
      video.pause()
      // Keep the last frame visible until the screenshot has faded back in.
      const [fade] = video.getAnimations()
      if (fade) fading.current = fade.finished.then(release, release)
      else release()
    }

    const sync = () => {
      if (!inView || document.hidden) {
        stop()
        return
      }

      // One attempt per hover, even if the tab or card becomes visible again.
      if (state !== 'idle') return
      window.clearTimeout(timer)
      timer = window.setTimeout(async () => {
        // A quick re-entry can overlap the previous hover's fade-out.
        await fading.current
        if (!inView || document.hidden || state !== 'idle') return
        state = 'started'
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
      inView = false
      video.removeEventListener('ended', stop)
      video.removeEventListener('error', stop)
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
      preload="none"
      disablePictureInPicture
      onPlaying={event => event.currentTarget.toggleAttribute('data-playing', !event.currentTarget.paused)}
    />
  )
}

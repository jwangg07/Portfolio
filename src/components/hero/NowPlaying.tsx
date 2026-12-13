'use client'

import { useEffect, useRef, useState } from 'react'
import type { ListeningStatus } from '@/lib/listenbrainz'
import './NowPlaying.css'

function timeAgo(timestamp: number) {
  const minutes = Math.floor((Date.now() - timestamp) / 60_000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return minutes + ' min ago'
  if (minutes < 1440) return Math.floor(minutes / 60) + ' hr ago'
  const days = Math.floor(minutes / 1440)
  return days + (days === 1 ? ' day ago' : ' days ago')
}

function SpotifyIcon() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm5.52 17.3c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.24c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14 4.38-1.32 9.78-.66 13.5 1.62.36.18.54.78.24 1.2zm.12-3.3C15.24 8.48 8.82 8.24 5.16 9.38c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z" />
    </svg>
  )
}

export default function NowPlaying() {
  const container = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<ListeningStatus | null>(null)

  useEffect(() => {
    let visible = false
    let timer: number | undefined
    let request: AbortController | undefined

    async function update() {
      const controller = new AbortController()
      request = controller
      try {
        const response = await fetch('/api/listenbrainz', { signal: controller.signal })
        if (!response.ok) throw new Error('Playback unavailable')
        const next: ListeningStatus | null = await response.json()
        if (!controller.signal.aborted) setStatus(next)
      } catch {
        // A network failure should never leave an old track looking live.
        if (!controller.signal.aborted) {
          setStatus(last => last?.song ? { ...last, song: { ...last.song, playing: false } } : last)
        }
      } finally {
        if (!controller.signal.aborted) timer = window.setTimeout(update, 30_000)
      }
    }

    function sync() {
      window.clearTimeout(timer)
      request?.abort()
      if (visible && !document.hidden) void update()
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    if (container.current) observer.observe(container.current)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      window.clearTimeout(timer)
      request?.abort()
    }
  }, [])

  const song = status?.song
  const label = song?.artist ? song.title + ' — ' + song.artist : song?.title
  return (
    <div className="now-playing" ref={container} data-playing={song?.playing}>
      {song && (
        <span className="listening-label">
          <span className="equalizer" aria-hidden="true"><i /><i /><i /><i /></span>
          Currently listening to
        </span>
      )}
      {status && (
        <span className="listening-detail">
          {song && (
            <>
              <a className="song-link" href={song.url} title={label} target="_blank" rel="noopener noreferrer">{label}</a>
              {!song.playing && (
                <time dateTime={new Date(song.updatedAt).toISOString()} title={new Date(song.updatedAt).toLocaleString()}>
                  ({timeAgo(song.updatedAt)})
                </time>
              )}
            </>
          )}
          {!status.spotifyProfile ? (
            <a className="listenbrainz-profile" href={status.listenbrainzProfile} target="_blank" rel="noopener noreferrer"
              aria-label="Jerry’s ListenBrainz profile" title="Jerry’s ListenBrainz profile">
              ListenBrainz
            </a>
          ) : (
            <a className="spotify-profile" href={status.spotifyProfile} target="_blank" rel="noopener noreferrer"
              aria-label="Jerry’s Spotify profile" title="Jerry’s Spotify profile">
              <SpotifyIcon />
            </a>
          )}
        </span>
      )}
    </div>
  )
}

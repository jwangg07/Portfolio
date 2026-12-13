'use client'

import { useEffect, useState, type MouseEvent } from 'react'
import { Piece } from '@/components/shared/PixelBlocks'
import './Harbour.css'

type Burst = { id: number; x: number; y: number }

export default function Harbour() {
  const [burst, setBurst] = useState<Burst | null>(null)

  useEffect(() => {
    if (!burst) return
    const finish = window.setTimeout(() => setBurst(null), 2100)
    return () => clearTimeout(finish)
  }, [burst])

  function launch(event: MouseEvent<HTMLButtonElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    // A keyboard launch always lands over the middle of the harbour.
    const x = event.detail ? (event.clientX - left) / width : .5
    const y = event.detail ? (event.clientY - top) / height : .35
    setBurst({ id: event.timeStamp, x, y })
  }

  return (
    <div className="harbour" data-ambient>
      <div className="ferry-lane" aria-hidden="true"><span /></div>
      <button
        className="sky-button"
        type="button"
        onClick={launch}
        aria-label="Launch fireworks over Vancouver’s waterfront"
      >
        {burst && (
          <span key={burst.id} className="fireworks" aria-hidden="true" style={{
            left: `clamp(max(20%, 112px), ${burst.x * 100}%, min(80%, 100% - 112px))`,
            top: `clamp(32%, ${burst.y * 100}%, 56%)`,
          }}>
            <span className="burst"><Piece shape="t" /></span>
            <span className="burst"><Piece shape="s" /></span>
            <span className="burst"><Piece shape="l" /></span>
          </span>
        )}
      </button>
    </div>
  )
}

'use client'

import dynamic from 'next/dynamic'
import { useRef, useState } from 'react'
import CloseButton from '@/components/shared/CloseButton'
import { siteContent } from '@/content/site'

const BuildMode = dynamic(() => import('./BuildMode'), {
  ssr: false,
  loading: () => <p className="game-loading" role="status">Loading Build Mode…</p>,
})

export default function BuildButton() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [loaded, setLoaded] = useState(false)
  const { title } = siteContent.buildMode

  return (
    <>
      <button
        type="button"
        className="icon-button button-outline"
        aria-label={title}
        aria-haspopup="dialog"
        onClick={() => {
          setLoaded(true)
          dialog.current?.showModal()
        }}
      >
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d="M7.2 5.5h9.6c2.1 0 3.1 1.2 3.7 3.6l1.7 7.6c.6 3.3-2.9 4.2-4.9 1.6L15.4 16H8.6l-1.9 2.3c-2 2.6-5.5 1.7-4.9-1.6l1.7-7.6c.6-2.4 1.6-3.6 3.7-3.6Z" />
          <path d="M6 10.8h4m-2-2v4m7-1h.1m2-2h.1" />
        </svg>
      </button>
      <dialog
        ref={dialog}
        className="game-dialog"
        aria-label={title}
        onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close() }}
      >
        <CloseButton label="Close Build Mode" />
        {loaded && <BuildMode />}
      </dialog>
    </>
  )
}

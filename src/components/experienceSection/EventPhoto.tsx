'use client'

import Image from 'next/image'
import { useState } from 'react'

type EventPhotoProps = {
  src: string
  alt: string
  fallback: string
  fallbackAlt: string
}

export default function EventPhoto({ src, alt, fallback, fallbackAlt }: EventPhotoProps) {
  const [failed, setFailed] = useState(false)

  return (
    <picture className="experience-image">
      <source media="(scripting: none)" srcSet={fallback} />
      <Image
        src={failed ? fallback : src}
        alt={failed ? fallbackAlt : alt}
        fill
        unoptimized
        onError={() => setFailed(true)}
      />
    </picture>
  )
}

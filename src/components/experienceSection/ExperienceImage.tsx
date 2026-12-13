'use client'

import Image from 'next/image'
import { useState } from 'react'

type ExperienceImageProps = {
  logo?: boolean
  src: string
  alt: string
  fallback: string
  fallbackAlt: string
}

export default function ExperienceImage({ src, alt, fallback, fallbackAlt, logo }: ExperienceImageProps) {
  const [failed, setFailed] = useState(false)

  const image = (
    <picture className={logo ? 'company-logo' : 'image-surface'}>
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

  return logo ? image : <div className="experience-image" data-depth>{image}</div>
}

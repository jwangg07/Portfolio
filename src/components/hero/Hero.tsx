import Image from 'next/image'
import Arrow from '@/components/shared/Arrow'
import BuildButton from '@/components/buildMode/BuildButton'
import { siteContent } from '@/content/site'
import './Hero.css'

export default function Hero() {
  const { hero } = siteContent

  return (
    <section className="hero" aria-labelledby="intro-title">
      <div className="sky" aria-hidden="true">
        <span className="block-t" />
        <span className="block-o" />
        <span className="block-s" />
        <span className="block-l" />
      </div>
      <div className="hero-copy">
        <div className="portrait">
          <Image
            src="/projects/profile.JPG"
            alt="Jerry Wang"
            width={1657}
            height={1649}
            sizes="120px"
            preload
          />
        </div>
        <h1 id="intro-title">{hero.greeting}<span>.</span></h1>
        <p className="tagline">{hero.headline}</p>
        <p className="hero-description">{hero.description}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore projects <Arrow direction="down" /></a>
          <BuildButton />
        </div>
        <a className="current-project" href="#mini-mailroom">
          <span aria-hidden="true" />
          Building <strong>Mini Mailroom</strong> <Arrow direction="up-right" />
        </a>
      </div>
    </section>
  )
}

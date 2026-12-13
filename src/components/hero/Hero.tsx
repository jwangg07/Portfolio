import Arrow from '@/components/shared/Arrow'
import BuildButton from '@/components/buildMode/BuildButton'
import { siteContent } from '@/content/site'
import NowPlaying from './NowPlaying'
import './Hero.css'

export default function Hero() {
  const { hero } = siteContent

  return (
    <section className="hero" aria-labelledby="intro-title" data-ambient data-depth>
      <div className="sky" aria-hidden="true">
        <span className="block-t" />
        <span className="block-o" />
        <span className="block-s" />
        <span className="block-l" />
        <i className="glint" />
        <i className="glint" />
        <i className="glint" />
        <i className="glint" />
        <i className="meteor" />
      </div>
      <div className="hero-copy">
        <h1 id="intro-title">{hero.name}<span>.</span></h1>
        <p className="hero-description">{hero.role} <span aria-hidden="true">✦</span> {hero.school}</p>
        {process.env.LISTENBRAINZ_USERNAME?.trim() && <NowPlaying />}
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore projects <Arrow direction="down" /></a>
          <BuildButton />
        </div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll to About me">
        <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24" fill="currentColor">
          <path d="M2 6h4v4H2zm5 5h4v4H7zm6 0h4v4h-4zm5-5h4v4h-4zm-8 10h4v4h-4z" />
        </svg>
      </a>
    </section>
  )
}

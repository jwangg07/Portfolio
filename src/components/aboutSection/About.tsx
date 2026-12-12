import { siteContent } from '@/content/site'
import Arrow from '@/components/shared/Arrow'
import { Piece } from '@/components/shared/PixelBlocks'

export default function About() {
  const { about, hero } = siteContent

  return (
    <section id="about" className="page-width about-section" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title"><Piece shape="s" />About me</h2>
      <div className="about-copy">
        <p>{about.description}</p>
        <p>{about.hobbies}</p>
        <a href={hero.resumeHref} target="_blank" rel="noopener noreferrer">
          View resume <Arrow direction="up-right" />
        </a>
      </div>
    </section>
  )
}

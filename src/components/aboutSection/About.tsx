import Image from 'next/image'
import { siteContent } from '@/content/site'
import Arrow from '@/components/shared/Arrow'
import { Piece } from '@/components/shared/PixelBlocks'
import './About.css'

export default function About() {
  const { about, hero } = siteContent

  return (
    <section id="about" className="page-width about-section" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title"><Piece shape="s" />About me</h2>
      <div className="portrait" data-depth>
        <div className="portrait-frame">
          <Image
            src="/projects/profile.JPG"
            alt="Jerry Wang"
            width={1657}
            height={1649}
            sizes="(max-width: 680px) 216px, (max-width: 1040px) 30vw, 328px"
          />
        </div>
      </div>
      <div className="about-copy">
        <p>{about.description}</p>
        <p>{about.interests} <a href="#mini-mailroom">Mini Mailroom</a>{about.project}</p>
        <p>
          I also enjoy playing <a href={about.tetrisHref} target="_blank" rel="noopener noreferrer">Tetris</a> or{' '}
          <a href={about.minesweeperHref} target="_blank" rel="noopener noreferrer">Minesweeper</a>.
        </p>
        <a className="about-resume" href={hero.resumeHref} target="_blank" rel="noopener noreferrer">
          View resume <Arrow direction="up-right" />
        </a>
      </div>
    </section>
  )
}

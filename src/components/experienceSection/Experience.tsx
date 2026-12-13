import Arrow from '@/components/shared/Arrow'
import { Piece } from '@/components/shared/PixelBlocks'
import ExperienceImage from './ExperienceImage'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="page-width experience-section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title"><Piece shape="l" />Experience</h2>
      <article className="experience-entry">
        <div>
          <div className="company">
            <ExperienceImage
              logo
              src="https://www.caterdash.com/round-icon.png"
              fallback="/experience/caterdash-initials.svg"
              alt=""
              fallbackAlt=""
            />
            <div>
              <h3>
                <a href="https://www.caterdash.com/" target="_blank" rel="noopener noreferrer">
                  CaterDash <Arrow direction="up-right" />
                </a>
              </h3>
              <p className="experience-date">
                <time dateTime="2027-01">Jan</time> – <time dateTime="2027-04">Apr 2027</time>
              </p>
            </div>
          </div>
          <p className="experience-role">Software Engineering Intern</p>
          <p className="experience-summary">
            CaterDash connects workplaces with local restaurants for team meals and events.
          </p>
        </div>
        <div className="experience-images">
          <ExperienceImage
            src="https://www.caterdash.com/popup-1.jpeg"
            alt="Grazing table at a CaterDash pop-up"
            fallback="/experience/board.webp"
            fallbackAlt="Illustration of a grazing board"
          />
          <ExperienceImage
            src="https://www.caterdash.com/popup-3.jpeg"
            alt="Sushi and sashimi spread at a CaterDash event"
            fallback="/experience/sushi.webp"
            fallbackAlt="Illustration of a sushi platter"
          />
        </div>
      </article>
    </section>
  )
}

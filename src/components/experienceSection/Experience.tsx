import Image from 'next/image'
import Arrow from '@/components/shared/Arrow'

export default function Experience() {
  return (
    <section id="experience" className="page-width experience-section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title">Experience</h2>
      <ol className="experience-timeline" role="list">
        <li className="experience-entry">
          <div className="experience-date">
            <span className="experience-year">2027</span>
            <span className="experience-months"><time dateTime="2027-01">Jan</time> – <time dateTime="2027-04">Apr</time></span>
          </div>
          <div className="experience-details">
            <a
              className="experience-link"
              href="https://www.caterdash.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-labelledby="caterdash-title caterdash-link-note"
            >
              <div className="experience-company">
                <Image
                  className="experience-logo"
                  src="https://www.caterdash.com/square-icon.png"
                  alt=""
                  width={52}
                  height={52}
                  unoptimized
                />
                <div>
                  <h3 id="caterdash-title">CaterDash</h3>
                  <p className="experience-position">Software Engineering Intern</p>
                </div>
                <span id="caterdash-link-note" className="sr-only">(opens in a new tab)</span>
                <Arrow direction="up-right" />
              </div>
              <p className="experience-summary">
                CaterDash connects workplaces with local restaurants for team meals and events.
              </p>
              <div className="experience-images">
                <div className="experience-image">
                  <Image
                    src="https://www.caterdash.com/popup-1.jpeg"
                    alt="Grazing table at a CaterDash pop-up"
                    fill
                    unoptimized
                  />
                </div>
                <div className="experience-image">
                  <Image
                    src="https://www.caterdash.com/popup-3.jpeg"
                    alt="Sushi and sashimi spread at a CaterDash event"
                    fill
                    unoptimized
                  />
                </div>
              </div>
            </a>
          </div>
        </li>
      </ol>
    </section>
  )
}

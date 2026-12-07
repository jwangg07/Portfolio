import Image from 'next/image'
import Arrow from '@/components/shared/Arrow'

export default function Experience() {
  return (
    <section id="experience" className="page-width experience-section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="section-title">Experience</h2>
      <a className="experience-entry" href="https://www.caterdash.com/" target="_blank" rel="noopener noreferrer">
        <Image
          className="experience-logo"
          src="https://www.caterdash.com/square-icon.png"
          alt=""
          width={52}
          height={52}
          unoptimized
        />
        <div>
          <h3>CaterDash</h3>
          <p><time dateTime="2027-01">January 2027</time> – <time dateTime="2027-04">April 2027</time></p>
        </div>
        <span className="sr-only">(opens in a new tab)</span>
        <Arrow direction="up-right" />
      </a>
    </section>
  )
}

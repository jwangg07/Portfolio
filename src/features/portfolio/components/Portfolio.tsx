import About from '@/components/aboutSection/About'
import Contact from '@/components/contactSection/Contact'
import Experience from '@/components/experienceSection/Experience'
import Harbour from '@/components/footer/Harbour'
import Hero from '@/components/hero/Hero'
import Projects from '@/components/projectsSection/Projects'
import Arrow from '@/components/shared/Arrow'
import { Piece } from '@/components/shared/PixelBlocks'
import SiteHeader from '@/components/shared/SiteHeader'
import { siteContent } from '@/content/site'

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      <main id="content" tabIndex={-1}>
        <Hero />
        <div className="margin-art" aria-hidden="true" data-ambient>
          <Piece shape="l" />
          <Piece shape="s" />
        </div>
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="site-footer">
        <Harbour />
        <div className="page-width footer-links">
          <span>{siteContent.footer.copyright}</span>
          <a href="#top">Back to top <Arrow direction="up" /></a>
        </div>
      </footer>
    </>
  )
}

import About from '@/components/aboutSection/About'
import Contact from '@/components/contactSection/Contact'
import Experience from '@/components/experienceSection/Experience'
import Hero from '@/components/hero/Hero'
import Projects from '@/components/projectsSection/Projects'
import Arrow from '@/components/shared/Arrow'
import SiteHeader from '@/components/shared/SiteHeader'
import { siteContent } from '@/content/site'

export default function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <SiteHeader />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="page-width site-footer">
        <span>{siteContent.footer.copyright}</span>
        <a href="#top">Back to top <Arrow direction="up" /></a>
      </footer>
    </>
  )
}

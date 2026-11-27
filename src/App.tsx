import { MotionConfig } from 'framer-motion'
import { useScrollRemeasure } from './lib/useScrollRemeasure'
import { Navigation } from './components/layout/Navigation'
import { Hero } from './components/hero/Hero'
import { Intro } from './components/intro/Intro'
import { About } from './components/about/About'
import { Cabin } from './components/cabin/Cabin'
import { Quotes } from './components/quotes/Quotes'
import { Testimonials } from './components/testimonials/Testimonials'
import { Experiences } from './components/experiences/Experiences'
import { Faq } from './components/faq/Faq'
import { Contact } from './components/contact/Contact'
import { Footer } from './components/layout/Footer'

export default function App() {
  useScrollRemeasure()
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-mist focus:px-4 focus:py-2 focus:text-forest"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Intro />
        <About />
        <Cabin />
        <Quotes />
        <Experiences />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

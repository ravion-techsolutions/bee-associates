import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ShowcaseCarousel from './components/ShowcaseCarousel'
import Stats from './components/Stats'
import Solar from './components/Solar'
import SolarCalculator from './components/SolarCalculator'
import CCTV from './components/CCTV'
import CCTVFinder from './components/CCTVFinder'
import WhyUs from './components/WhyUs'
import HowItWorks from './components/HowItWorks'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Brands from './components/Brands'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import MobileActionBar from './components/MobileActionBar'
import ScrollProgress from './components/ScrollProgress'
import Preloader from './components/Preloader'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t = setTimeout(() => setLoading(false), reduced ? 0 : 1400)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {loading && <Preloader />}
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <ShowcaseCarousel />
        <Stats />
        <Solar />
        <SolarCalculator />
        <CCTV />
        <CCTVFinder />
        <WhyUs />
        <HowItWorks />
        <Gallery />
        <Testimonials />
        <Brands />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileActionBar />
    </>
  )
}

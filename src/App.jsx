import React, { useState, useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { AntigravityCanvas } from './components/AntigravityCanvas'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutAndOfferSection } from './components/AboutAndOfferSection'
import { ProjectsShowcaseSection } from './components/ProjectsShowcaseSection'
import { ExperienceTimelineSection } from './components/ExperienceTimelineSection'
import { ContactFooterSection } from './components/ContactFooterSection'
import { SectionDivider } from './components/SectionDivider'

export default function App() {
  const [hoveredAura, setHoveredAura] = useState(null)
  const [showBackToTop, setShowBackToTop] = useState(false)
  const lenisRef = useRef(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    const onScroll = () => setShowBackToTop(window.scrollY > 360)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      lenis.destroy()
    }
  }, [])

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="relative min-h-screen bg-[#05060B] text-slate-100 selection:bg-violet-500/40 selection:text-white">
      <AntigravityCanvas activeAuraColor={hoveredAura} />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <SectionDivider />
        <AboutAndOfferSection />
        <SectionDivider />
        <ProjectsShowcaseSection onHoverAura={setHoveredAura} />
        <SectionDivider />
        <ExperienceTimelineSection />
        <SectionDivider />
      </main>
      <ContactFooterSection />

      {/* Always-available floating Back to Top button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            onClick={scrollToTop}
            aria-label="Volver arriba"
            title="Volver arriba"
            className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0E101C]/85 border border-violet-400/40 text-white backdrop-blur-md shadow-[0_0_24px_rgba(139,92,246,0.35)] hover:bg-violet-500/30 hover:-translate-y-0.5 cursor-pointer transition-all"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

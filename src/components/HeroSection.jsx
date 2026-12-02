import React, { useState, useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download, User } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const ROLES = ['Backend & Cloud', 'IA & Automatización', 'Full-Stack']

export function HeroSection() {
  const sectionRef = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [photoError, setPhotoError] = useState(false)

  useEffect(() => {
    const currentWord = ROLES[roleIndex]
    const speed = isDeleting ? 42 : 80

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentWord.length) {
        setDisplayedText(currentWord.slice(0, displayedText.length + 1))
      } else if (!isDeleting && displayedText.length === currentWord.length) {
        setTimeout(() => setIsDeleting(true), 1850)
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentWord.slice(0, displayedText.length - 1))
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [displayedText, isDeleting, roleIndex])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 75])
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const sideTextOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const leftTextX = useTransform(scrollYProgress, [0, 0.6], [0, -36])
  const rightTextX = useTransform(scrollYProgress, [0, 0.6], [0, 36])

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Full-Width 3-Column Clean Stage */}
      <div className="my-auto mx-auto w-full max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
        {/* LEFT: Greeting + Israel (white) Martínez (Gemini Gradient) + Title + CTAs */}
        <motion.div
          style={{ opacity: sideTextOpacity, x: leftTextX }}
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 text-center lg:text-left z-10 space-y-4"
        >
          <div>
            <p className="text-sm sm:text-base font-mono-code uppercase tracking-[0.18em] text-violet-300/90 mb-2">
              Hola, soy
            </p>
            <h1 className="text-5xl sm:text-6xl xl:text-[4rem] font-extrabold tracking-tight leading-[1.03]">
              <span className="text-white block">{PROFILE.displayFirst}</span>
              <span className="gemini-gradient-text block">{PROFILE.displaySecond}</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg font-semibold text-white/95">
              {PROFILE.title}
            </p>
            <p className="mt-2 text-sm text-slate-400 max-w-sm mx-auto lg:mx-0 leading-relaxed">
              Construyo sistemas escalables, APIs robustas y soluciones de automatización e IA.
            </p>
          </div>

          {/* Clean Primary CTA Pair: Contáctame -> #contacto | Descargar CV -> PDF */}
          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <a
              href="#contacto"
              className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold bg-white text-[#05060B] hover:scale-[1.03] transition-transform shadow-lg"
            >
              <span>Contáctame</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href={PROFILE.cvUrl}
              download="CV_Israel_Ibarra_Martinez_2026.pdf"
              className="gemini-btn-shimmer group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white border border-violet-300/45 shadow-[0_0_28px_rgba(139,92,246,0.28)] hover:shadow-[0_0_38px_rgba(244,114,182,0.45)] hover:-translate-y-0.5 transition-all"
            >
              <Download className="h-4 w-4 text-white transition-transform group-hover:translate-y-0.5" />
              <span>Descargar CV</span>
            </a>
          </div>
        </motion.div>

        {/* CENTER: Floating Cutout Portrait over Pure Animated Antigravity / Gemini Glow */}
        <motion.div
          style={{ y: portraitY, scale: portraitScale }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 relative flex items-center justify-center z-10"
        >
          {/* Soft Multi-Color Gemini Nebula Aura (No sharp ring cutting the torso!) */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360, scale: [1, 1.07, 1] }}
            transition={{
              rotate: { duration: 20, repeat: Infinity, ease: 'linear' },
              scale: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[430px] sm:w-[430px] rounded-full blur-[72px] opacity-55"
            style={{
              background:
                'conic-gradient(from 0deg, rgba(66, 133, 244, 0.72), rgba(139, 92, 246, 0.72), rgba(236, 72, 153, 0.56), rgba(34, 211, 238, 0.50), rgba(66, 133, 244, 0.72))',
            }}
          />

          {/* Secondary Breathing Violet Core Behind Shoulders */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.32, 0.5, 0.32] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute h-[240px] w-[240px] sm:h-[300px] sm:w-[300px] rounded-full blur-[55px]"
            style={{
              background:
                'radial-gradient(circle, rgba(96,165,250,0.48) 0%, rgba(168,85,247,0.38) 55%, transparent 100%)',
            }}
          />

          {/* Frameless Floating Portrait (Pure silhouette dissolving smoothly into #05060B) */}
          <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            className="group relative h-[380px] w-[304px] sm:h-[465px] sm:w-[372px] flex items-end justify-center"
          >
            {!photoError ? (
              <img
                src="/images/israel-foto.png"
                alt="Israel Ibarra Martínez"
                onError={() => setPhotoError(true)}
                style={{
                  maskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 98%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, black 0%, black 70%, transparent 98%)',
                }}
                className="relative z-10 h-full w-full object-contain object-bottom select-none"
              />
            ) : (
              <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center select-none rounded-[2.6rem] border border-white/12 bg-white/[0.03]">
                <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-blue-500/20 via-violet-500/25 to-pink-500/20 border border-white/15 flex items-center justify-center mb-4">
                  <User className="h-12 w-12 text-violet-200/80 stroke-[1.4]" />
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  Tu foto irá aquí al centro
                </span>
                <span className="mt-1.5 text-[11px] font-mono-code text-slate-400">
                  public/images/israel-foto.png
                </span>
              </div>
            )}
          </motion.div>
        </motion.div>

        {/* RIGHT: Dynamic Gemini-Gradient Role */}
        <motion.div
          style={{ opacity: sideTextOpacity, x: rightTextX }}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 text-center lg:text-left lg:pl-6 z-10"
        >
          <p className="text-base sm:text-lg font-medium text-slate-300 mb-1">
            Desarrollador de
          </p>
          <div className="min-h-[42px] sm:min-h-[50px] flex items-center justify-center lg:justify-start">
            <span className="text-2xl sm:text-3xl xl:text-[2.25rem] font-bold tracking-tight gemini-gradient-text whitespace-nowrap">
              {displayedText}
              <span className="inline-block w-[2px] h-7 sm:h-8 bg-violet-400 ml-1 align-middle animate-pulse" />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-bold tracking-tight text-white mt-0.5">
            Software
          </p>
        </motion.div>
      </div>

      {/* Subtle Scroll Hint at bottom center */}
      <div className="mx-auto pt-4 z-10">
        <a
          href="#sobre-mi"
          className="text-xs font-mono-code text-slate-500 hover:text-slate-300 transition-colors"
        >
          ↓ desplaza para explorar
        </a>
      </div>
    </section>
  )
}

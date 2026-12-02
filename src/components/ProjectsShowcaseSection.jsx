import React, { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
  X,
  Layers,
  Smartphone,
  Monitor,
  Pause,
  Play,
} from 'lucide-react'
import { PROJECTS } from '../data/portfolioData'

// Generous 14s auto-advance so visitors can comfortably explore each gallery
const AUTO_INTERVAL_MS = 14000

function ScreenContent({
  slide,
  project,
  onZoom,
  isActiveDevice,
  isMobileScreen = false,
  canNavigate,
  onPrevSlide,
  onNextSlide,
}) {
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    setImgError(false)
  }, [slide?.id, slide?.image])

  if (!slide) return null

  const handleDragEnd = (_, info) => {
    if (!canNavigate || !isActiveDevice) return
    if (info.offset.x < -45) onNextSlide?.()
    else if (info.offset.x > 45) onPrevSlide?.()
  }

  if (slide.chatPreview && (!slide.image || imgError)) {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between bg-[#0B0E17]">
        <div className="flex items-center justify-between text-[10px] font-mono-code">
          <span style={{ color: project.theme.accent }}>{slide.chatPreview.platform}</span>
          <span className="text-white/50">Institucional</span>
        </div>
        <div className="space-y-2 my-auto py-1">
          {slide.chatPreview.userMsg && (
            <div className="flex justify-end">
              <div className="rounded-xl rounded-tr-xs px-3 py-1.5 text-[11px] max-w-[88%] text-white bg-white/15">
                {slide.chatPreview.userMsg}
              </div>
            </div>
          )}
          <div className="flex justify-start">
            <div className="rounded-xl rounded-tl-xs p-2.5 text-[10.5px] text-white/90 bg-black/55 border border-white/10 space-y-1 max-w-[94%]">
              {slide.chatPreview.botLines.map((l, i) => (
                <p key={i} className={i === 0 ? 'font-semibold text-white' : ''}>
                  {l}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.galleryType === 'gis-layers' && (!slide.image || imgError)) {
    const layers = [
      { title: 'QGIS · Cartografía Histórica', tag: 'Mapas' },
      { title: 'Django REST · Endpoints Espaciales', tag: 'API' },
      { title: 'PostgreSQL + PostGIS · Geometrías', tag: 'Datos' },
    ]
    return (
      <div className="w-full h-full flex flex-col justify-center gap-2.5 p-5 bg-[#081611]">
        {layers.map((l) => (
          <div
            key={l.title}
            className="rounded-xl p-3.5 flex items-center justify-between border border-emerald-400/25 bg-black/35"
          >
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4" style={{ color: project.theme.accent }} />
              <span className="text-xs sm:text-sm font-semibold text-white">{l.title}</span>
            </div>
            <span className="text-[11px] font-mono-code" style={{ color: project.theme.accent }}>
              {l.tag}
            </span>
          </div>
        ))}
      </div>
    )
  }

  return !imgError && slide.image ? (
    <motion.div
      drag={canNavigate && isActiveDevice ? 'x' : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.22}
      onDragEnd={handleDragEnd}
      className="relative w-full h-full group overflow-hidden bg-[#080A12] cursor-grab active:cursor-grabbing"
    >
      <img
        src={slide.image}
        alt={slide.title}
        draggable={false}
        onError={() => setImgError(true)}
        className={`w-full h-full select-none pointer-events-none ${
          isMobileScreen ? 'object-cover object-top' : 'object-contain bg-[#0B0D14]'
        }`}
      />

      {/* In-Frame Left / Right Gallery Arrows (Directly on the screen!) */}
      {isActiveDevice && canNavigate && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onPrevSlide?.()
            }}
            aria-label="Imagen anterior"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white border border-white/25 backdrop-blur-md hover:bg-black/85 hover:scale-105 cursor-pointer transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onNextSlide?.()
            }}
            aria-label="Siguiente imagen"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/65 text-white border border-white/25 backdrop-blur-md hover:bg-black/85 hover:scale-105 cursor-pointer transition-all"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {isActiveDevice && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onZoom(slide)
          }}
          className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium bg-black/75 text-white border border-white/20 backdrop-blur-md cursor-pointer opacity-85 hover:opacity-100"
        >
          <Maximize2 className="h-3 w-3" />
          Ampliar
        </button>
      )}
    </motion.div>
  ) : (
    <div className="w-full h-full p-5 flex flex-col items-center justify-center text-center bg-[#090C14] space-y-2">
      <ImageIcon className="h-7 w-7 opacity-60" style={{ color: project.theme.accent }} />
      <p className="text-xs font-semibold text-white">{slide.title}</p>
    </div>
  )
}

/* REALISTIC LAPTOP HARDWARE SHELL (Widescreen 16:9 Bezel + Camera + Angled Metallic Keyboard Deck!) */
function LaptopHardwareFrame({ children, isActive, onClick, className = '' }) {
  return (
    <div onClick={onClick} className={`flex flex-col items-center ${className}`}>
      {/* Laptop Lid / Screen (16:9 so widescreen screenshots never get cropped!) */}
      <div
        className={`w-full aspect-[16/9] rounded-t-2xl rounded-b-[4px] p-1.5 sm:p-2 bg-[#141722] border-2 shadow-2xl flex flex-col transition-colors ${
          isActive ? 'border-white/35' : 'border-white/15'
        }`}
      >
        {/* Tiny webcam dot */}
        <div className="mx-auto mb-1 h-1.5 w-1.5 rounded-full bg-white/25 shrink-0" />
        {/* Actual Screen Viewport */}
        <div className="flex-1 rounded-lg overflow-hidden bg-[#0B0D14] relative">
          {children}
        </div>
      </div>

      {/* Realistic Angled Keyboard Deck & Base */}
      <div className="relative w-[106%] h-4 sm:h-5 rounded-b-xl bg-gradient-to-b from-[#2A2E3F] via-[#1C1F2C] to-[#11131C] border-x border-b border-white/15 shadow-[0_14px_30px_rgba(0,0,0,0.65)] flex flex-col items-center justify-start pt-1">
        {/* Subtle Keyboard Key-Row Texture */}
        <div className="w-[72%] h-[3px] rounded-full bg-black/50 mb-0.5" />
        {/* Trackpad Lip Notch */}
        <div className="w-16 h-1 rounded-b-md bg-white/20" />
      </div>
    </div>
  )
}

function DualDeviceStage({
  project,
  deviceMode,
  onSwitchDevice,
  slideIndex,
  onPrevSlide,
  onNextSlide,
  onZoom,
}) {
  const hasDesktop = (project.desktopSlides?.length || 0) > 0
  const hasMobile = (project.mobileSlides?.length || 0) > 0
  const isDual = hasDesktop && hasMobile

  const desktopSlides = project.desktopSlides || []
  const mobileSlides = project.mobileSlides || []

  const desktopSlide =
    desktopSlides[deviceMode === 'desktop' ? slideIndex % Math.max(desktopSlides.length, 1) : 0]
  const mobileSlide =
    mobileSlides[deviceMode === 'mobile' ? slideIndex % Math.max(mobileSlides.length, 1) : 0]

  // FLOATING macOS WINDOW MODE (GeoAPI — standardized compact height!)
  if (project.galleryType === 'gis-layers') {
    return (
      <div className="w-full h-[290px] sm:h-[385px] flex items-center justify-center">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-full max-w-[660px] rounded-2xl overflow-hidden border border-emerald-400/30 bg-[#07140F]/95 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        >
          {/* macOS Window Titlebar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-black/45 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <span className="text-[11px] font-mono-code text-emerald-200/70">
              geoapi · arquitectura geoespacial
            </span>
            <span className="w-10" />
          </div>
          <div className="h-[255px] sm:h-[305px]">
            <ScreenContent
              slide={desktopSlide}
              project={project}
              onZoom={onZoom}
              isActiveDevice={true}
              canNavigate={false}
            />
          </div>
        </motion.div>
      </div>
    )
  }

  // DUAL DEVICE MODE (Standardized compact height: Laptop + Phone in 3D Perspective!)
  if (isDual) {
    const isDesktopActive = deviceMode === 'desktop'

    return (
      <div className="relative w-full h-[290px] sm:h-[385px] flex items-center justify-center select-none">
        {/* REALISTIC LAPTOP FRAME */}
        <motion.div
          animate={{
            scale: isDesktopActive ? 1 : 0.86,
            x: isDesktopActive ? -22 : -40,
            y: isDesktopActive ? 0 : -10,
            opacity: isDesktopActive ? 1 : 0.48,
            zIndex: isDesktopActive ? 20 : 10,
          }}
          transition={{ type: 'spring', stiffness: 230, damping: 26 }}
          className={`w-[86%] sm:w-[80%] max-w-[610px] ${
            isDesktopActive ? 'cursor-default' : 'cursor-pointer hover:opacity-75'
          }`}
          style={{
            filter: isDesktopActive ? 'brightness(1)' : 'brightness(0.62)',
          }}
        >
          <LaptopHardwareFrame
            isActive={isDesktopActive}
            onClick={() => !isDesktopActive && onSwitchDevice('desktop')}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={desktopSlide.id}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22 }}
                className="w-full h-full"
              >
                <ScreenContent
                  slide={desktopSlide}
                  project={project}
                  onZoom={onZoom}
                  isActiveDevice={isDesktopActive}
                  isMobileScreen={false}
                  canNavigate={desktopSlides.length > 1}
                  onPrevSlide={onPrevSlide}
                  onNextSlide={onNextSlide}
                />
              </motion.div>
            </AnimatePresence>
          </LaptopHardwareFrame>
        </motion.div>

        {/* PHONE FRAME (Layered in 3D Perspective on right/front) */}
        <motion.div
          onClick={() => isDesktopActive && onSwitchDevice('mobile')}
          animate={{
            scale: !isDesktopActive ? 1.05 : 0.80,
            x: !isDesktopActive ? 0 : 12,
            y: !isDesktopActive ? 0 : 18,
            opacity: !isDesktopActive ? 1 : 0.68,
            zIndex: !isDesktopActive ? 25 : 15,
          }}
          transition={{ type: 'spring', stiffness: 230, damping: 26 }}
          className={`absolute right-1 sm:right-3 bottom-1 sm:bottom-2 h-[250px] sm:h-[315px] aspect-[9/19] rounded-[1.8rem] p-1.5 bg-[#090B12] border-2 shadow-2xl overflow-hidden ${
            !isDesktopActive
              ? 'border-white/50 cursor-default'
              : 'border-white/20 cursor-pointer hover:opacity-90'
          }`}
          style={{
            filter: !isDesktopActive ? 'brightness(1)' : 'brightness(0.68)',
          }}
        >
          <div className="w-full h-full rounded-[1.35rem] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={mobileSlide.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.22 }}
                className="w-full h-full"
              >
                <ScreenContent
                  slide={mobileSlide}
                  project={project}
                  onZoom={onZoom}
                  isActiveDevice={!isDesktopActive}
                  isMobileScreen={true}
                  canNavigate={mobileSlides.length > 1}
                  onPrevSlide={onPrevSlide}
                  onNextSlide={onNextSlide}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    )
  }

  // MOBILE-ONLY STAGE (AlertBot — standardized compact height!)
  if (hasMobile && !hasDesktop) {
    return (
      <div
        className="w-full h-[290px] sm:h-[385px] rounded-2xl p-4 sm:p-5 border flex flex-col sm:flex-row items-center justify-center gap-6 overflow-hidden"
        style={{
          backgroundColor: project.theme.surface,
          borderColor: project.theme.border,
        }}
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative h-full max-h-[330px] aspect-[9/19] rounded-[1.8rem] p-1.5 bg-[#090B12] border-2 border-white/25 shadow-2xl overflow-hidden shrink-0"
        >
          <div className="w-full h-full rounded-[1.35rem] overflow-hidden">
            <ScreenContent
              slide={mobileSlide}
              project={project}
              onZoom={onZoom}
              isActiveDevice={true}
              isMobileScreen={true}
              canNavigate={mobileSlides.length > 1}
              onPrevSlide={onPrevSlide}
              onNextSlide={onNextSlide}
            />
          </div>
        </motion.div>

        <div className="hidden sm:flex flex-col justify-center space-y-2 max-w-[260px]">
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase"
            style={{ color: project.theme.accent }}
          >
            <Smartphone className="h-3.5 w-3.5" />
            Vista Móvil
          </span>
          <h4 className="text-base font-bold text-white leading-snug">{mobileSlide.title}</h4>
          <p className="text-xs text-white/75 leading-relaxed">{mobileSlide.caption}</p>
        </div>
      </div>
    )
  }

  // DESKTOP-ONLY STAGE (eXplora — standardized compact height!)
  return (
    <div className="w-full h-[290px] sm:h-[385px] flex items-center justify-center">
      <LaptopHardwareFrame isActive={true} className="w-full max-w-[650px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={desktopSlide?.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full"
          >
            <ScreenContent
              slide={desktopSlide}
              project={project}
              onZoom={onZoom}
              isActiveDevice={true}
              isMobileScreen={false}
              canNavigate={desktopSlides.length > 1}
              onPrevSlide={onPrevSlide}
              onNextSlide={onNextSlide}
            />
          </motion.div>
        </AnimatePresence>
      </LaptopHardwareFrame>
    </div>
  )
}

export function ProjectsShowcaseSection({ onHoverAura }) {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [deviceMode, setDeviceMode] = useState('desktop')
  const [slideIndex, setSlideIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [zoomedSlide, setZoomedSlide] = useState(null)
  const lightboxHistoryRef = useRef(false)

  const closeLightbox = () => {
    setZoomedSlide(null)
    if (lightboxHistoryRef.current) {
      lightboxHistoryRef.current = false
      window.history.back()
    }
  }

  // Close lightbox with Escape key or mobile/browser Back button
  useEffect(() => {
    if (!zoomedSlide) return

    if (!lightboxHistoryRef.current) {
      window.history.pushState({ lightbox: true }, '')
      lightboxHistoryRef.current = true
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeLightbox()
      }
    }

    const handlePopState = () => {
      lightboxHistoryRef.current = false
      setZoomedSlide(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [zoomedSlide])

  const project = PROJECTS[activeIndex]
  const nextIdx = (activeIndex + 1) % PROJECTS.length
  const nextProject = PROJECTS[nextIdx]

  const hasDesktop = (project.desktopSlides?.length || 0) > 0
  const hasMobile = (project.mobileSlides?.length || 0) > 0
  const isDual = hasDesktop && hasMobile

  const activeSlides =
    deviceMode === 'mobile' && hasMobile
      ? project.mobileSlides
      : hasDesktop
        ? project.desktopSlides
        : project.mobileSlides || []

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const sideX = useTransform(scrollYProgress, [0, 0.5, 1], [-70, 0, -30])

  useEffect(() => {
    onHoverAura?.(PROJECTS[activeIndex].theme.accentSolid)
    const p = PROJECTS[activeIndex]
    setDeviceMode(p.desktopSlides?.length > 0 ? 'desktop' : 'mobile')
    setSlideIndex(0)
  }, [activeIndex, onHoverAura])

  // Continuous 14s auto-rotation (pauses when user clicks Pausar or zooms an image)
  useEffect(() => {
    if (isPaused || zoomedSlide) return
    const timer = setInterval(() => {
      setDirection(1)
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length)
    }, AUTO_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [activeIndex, isPaused, zoomedSlide])

  const goToProject = (idx, dir = 1) => {
    setDirection(dir)
    setActiveIndex(idx)
  }

  const handleSwitchDevice = (mode) => {
    setDeviceMode(mode)
    setSlideIndex(0)
  }

  const handlePrevSlide = () => {
    if (activeSlides.length <= 1) return
    setSlideIndex((prev) => (prev - 1 + activeSlides.length) % activeSlides.length)
  }

  const handleNextSlide = () => {
    if (activeSlides.length <= 1) return
    setSlideIndex((prev) => (prev + 1) % activeSlides.length)
  }

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="relative py-16 sm:py-24 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-violet-300/80 font-mono-code mb-2">
              Portafolio Seleccionado
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
              Proyectos <span className="gemini-gradient-text">Destacados</span>
            </h2>
          </div>

          <motion.span
            style={{ x: sideX }}
            className="hidden lg:inline-block font-mono-code text-xs text-slate-400 rounded-xl px-3.5 py-2 bg-white/[0.03] border border-white/10"
          >
            git log --oneline -n 5
          </motion.span>
        </div>

        {/* FULL-COLOR CINEMATIC PANEL (Uniform height & centered symmetrical mobile bar across all 5 projects!) */}
        <div
          style={{
            background: project.theme.panelBg,
            border: `1px solid ${project.theme.border}`,
          }}
          className="relative rounded-[2.2rem] p-5 sm:p-7 lg:p-8 min-h-[870px] sm:min-h-[840px] lg:min-h-[560px] flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-700"
        >
          {/* Top Bar: Symmetrical Centered Selector Pills & Media Controls on Mobile */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 mb-5 sm:mb-4">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              {PROJECTS.map((p, idx) => {
                const active = idx === activeIndex
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => goToProject(idx, idx > activeIndex ? 1 : -1)}
                    className="rounded-full px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-medium cursor-pointer transition-all"
                    style={{
                      backgroundColor: active ? '#FFFFFF' : 'rgba(0,0,0,0.22)',
                      color: active ? '#090B13' : 'rgba(255,255,255,0.82)',
                      border: `1px solid ${active ? '#FFFFFF' : 'rgba(255,255,255,0.16)'}`,
                    }}
                  >
                    {p.index} · {p.title}
                  </button>
                )
              })}
            </div>

            <div className="flex items-center justify-center gap-2.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => goToProject((activeIndex - 1 + PROJECTS.length) % PROJECTS.length, -1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/25 border border-white/20 text-white hover:bg-black/40 cursor-pointer transition-all"
                aria-label="Proyecto anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className={`inline-flex h-9 w-9 items-center justify-center rounded-full border cursor-pointer transition-all ${
                  isPaused
                    ? 'bg-white text-[#090B13] border-white'
                    : 'bg-black/25 border-white/20 text-white hover:bg-black/40'
                }`}
                title={isPaused ? 'Reanudar' : 'Pausar'}
                aria-label={isPaused ? 'Reanudar presentación' : 'Pausar presentación'}
              >
                {isPaused ? <Play className="h-3.5 w-3.5 ml-0.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => goToProject((activeIndex + 1) % PROJECTS.length, 1)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/25 border border-white/20 text-white hover:bg-black/40 cursor-pointer transition-all"
                aria-label="Siguiente proyecto"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* SLIDING GPU CONTENT */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={project.id}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 55 : -55, scale: 0.985 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: direction > 0 ? -55 : 55, scale: 0.985 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* LEFT 4 COLS (Fixed mobile min-height so shorter descriptions never shrink the panel!) */}
              <div className="lg:col-span-4 space-y-4 sm:space-y-5 min-h-[390px] sm:min-h-[325px] lg:min-h-0 flex flex-col justify-center">
                <div className="flex items-center gap-2.5 text-xs font-mono-code text-white/80">
                  <span className="rounded-full px-3 py-1 bg-black/25 border border-white/15">
                    {project.areaLabel}
                  </span>
                  <span>· {project.status}</span>
                </div>

                <div>
                  {project.logo ? (
                    <>
                      <h3 className="sr-only">{project.title}</h3>
                      <img
                        src={project.logo}
                        alt={project.title}
                        className="h-11 sm:h-14 w-auto object-contain select-none"
                      />
                    </>
                  ) : (
                    <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                      {project.title}
                    </h3>
                  )}
                  <p className="mt-2.5 text-base font-medium" style={{ color: project.theme.accent }}>
                    {project.subtitle}
                  </p>
                </div>

                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{ color: project.theme.textMuted }}
                >
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full px-3.5 py-1 text-xs font-mono-code bg-black/25 border border-white/15 text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.liveUrl && (
                  <div className="pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-bold bg-white text-[#090B13] hover:scale-[1.03] transition-transform shadow-lg"
                    >
                      <Compass className="h-4 w-4 text-orange-600 transition-transform duration-500 group-hover:rotate-45" />
                      <span>Explorar sitio en vivo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>

              {/* RIGHT 8 COLS: LARGE REALISTIC LAPTOP & PHONE GALLERY STAGE */}
              <div className="lg:col-span-8 space-y-2">
                {/* Reserved fixed-height top bar so Dual-Device toggle never causes vertical jump */}
                <div className="h-8 flex items-center justify-end">
                  {isDual && (
                    <div className="inline-flex items-center gap-1 rounded-full p-1 bg-black/30 border border-white/15">
                      <button
                        type="button"
                        onClick={() => handleSwitchDevice('desktop')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium cursor-pointer transition-all ${
                          deviceMode === 'desktop'
                            ? 'bg-white text-[#090B13]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        <Monitor className="h-3.5 w-3.5" />
                        Computadora
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSwitchDevice('mobile')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-medium cursor-pointer transition-all ${
                          deviceMode === 'mobile'
                            ? 'bg-white text-[#090B13]'
                            : 'text-white/75 hover:text-white'
                        }`}
                      >
                        <Smartphone className="h-3.5 w-3.5" />
                        Teléfono
                      </button>
                    </div>
                  )}
                </div>

                <DualDeviceStage
                  project={project}
                  deviceMode={deviceMode}
                  onSwitchDevice={handleSwitchDevice}
                  slideIndex={slideIndex}
                  onPrevSlide={handlePrevSlide}
                  onNextSlide={handleNextSlide}
                  onZoom={setZoomedSlide}
                />

                {/* Minimal Indicator Dots + Next Project Mini Trigger (NO cluttered text slide buttons!) */}
                <div className="flex items-center justify-between gap-4 pt-2">
                  <div className="flex items-center gap-2">
                    {activeSlides.length > 1 &&
                      activeSlides.map((s, sIdx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSlideIndex(sIdx)}
                          aria-label={`Ver vista ${sIdx + 1}`}
                          className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${
                            sIdx === slideIndex
                              ? 'w-7 bg-white'
                              : 'w-2 bg-white/35 hover:bg-white/60'
                          }`}
                        />
                      ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => goToProject(nextIdx, 1)}
                    className="inline-flex items-center gap-2.5 rounded-2xl px-3.5 py-2 bg-black/30 border border-white/20 hover:bg-black/45 cursor-pointer transition-all text-left"
                  >
                    <span
                      className="h-3 w-3 rounded-full shrink-0"
                      style={{ backgroundColor: nextProject.theme.accentSolid }}
                    />
                    <div className="leading-tight">
                      <span className="block text-[10px] font-mono-code text-white/60">
                        Siguiente
                      </span>
                      <span className="text-xs font-bold text-white">{nextProject.title} →</span>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* 14s Auto-Advance Progress Line */}
          {!isPaused && !zoomedSlide && (
            <motion.div
              key={`${project.id}-timer`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_INTERVAL_MS / 1000, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="absolute bottom-0 inset-x-0 h-[3px] bg-white/50"
            />
          )}
        </div>
      </div>

      {/* Pure Image Lightbox rendered via Portal above Navbar (Click outside, Esc, X, or Back to close) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {zoomedSlide && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                role="dialog"
                aria-modal="true"
                aria-label={zoomedSlide.title}
                className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-3 p-6 sm:p-12 bg-black/90 backdrop-blur-md cursor-zoom-out"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    closeLightbox()
                  }}
                  className="fixed top-5 right-5 z-[1000] rounded-full p-3 bg-white/15 text-white border border-white/35 hover:bg-white hover:text-[#05060B] cursor-pointer transition-all shadow-2xl"
                  aria-label="Cerrar imagen"
                >
                  <X className="h-5 w-5" />
                </button>
                <img
                  src={zoomedSlide.image}
                  alt={zoomedSlide.title}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[78vh] max-w-[88vw] w-auto h-auto rounded-2xl border border-white/15 shadow-2xl object-contain cursor-default"
                />
                <span className="text-[11px] font-mono-code text-white/65 pointer-events-none select-none">
                  Toca fuera · Esc · Atrás para cerrar
                </span>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  )
}

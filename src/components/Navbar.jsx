import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const LINKS = [
  { id: 'sobre-mi', label: 'Sobre mí', href: '#sobre-mi' },
  { id: 'especialidades', label: 'Herramientas', href: '#especialidades' },
  { id: 'proyectos', label: 'Proyectos', href: '#proyectos' },
  { id: 'trayectoria', label: 'Trayectoria', href: '#trayectoria' },
  { id: 'contacto', label: 'Contacto', href: '#contacto' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
      if (window.scrollY < 320) {
        setActiveId('')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    const sectionIds = LINKS.map((l) => l.id)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: 0.08 }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-[#05060B]/84 backdrop-blur-xl border-b border-white/[0.07] py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 flex items-center justify-between">
        <a
          href="#inicio"
          className="inline-flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-white hover:opacity-95 transition-opacity"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06] border border-white/15 text-violet-300">
            <Code2 className="h-4 w-4" />
          </span>
          <span>
            {PROFILE.displayFirst} {PROFILE.displaySecond}
          </span>
        </a>

        <nav aria-label="Principal" className="hidden md:flex items-center gap-8 lg:gap-10">
          {LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1.5 text-sm sm:text-[15px] font-medium transition-all duration-500"
              >
                <span
                  className={`transition-all duration-500 ${
                    isActive
                      ? 'gemini-gradient-text font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </span>

                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-gemini-underline"
                      initial={{ opacity: 0, scaleX: 0.3 }}
                      animate={{ opacity: 1, scaleX: 1 }}
                      exit={{ opacity: 0, scaleX: 0.3 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute -bottom-0.5 inset-x-0 h-[2px] rounded-full bg-gradient-to-r from-blue-400 via-violet-400 to-pink-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]"
                    />
                  )}
                </AnimatePresence>
              </a>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden text-slate-300 hover:text-white p-1"
          aria-label="Menú"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#080A12]/95 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex flex-col gap-3">
          {LINKS.map((link) => {
            const isActive = activeId === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-base py-1.5 font-medium ${
                  isActive ? 'gemini-gradient-text' : 'text-slate-200'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </div>
      )}
    </header>
  )
}

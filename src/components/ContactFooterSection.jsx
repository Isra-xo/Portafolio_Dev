import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, Award, Download } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const SOCIAL_ICONS = [
  {
    label: 'Correo',
    sub: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    icon: Mail,
    glow: 'from-pink-500/40 via-violet-500/35 to-blue-500/40',
  },
  {
    label: 'LinkedIn',
    sub: 'Perfil profesional',
    href: PROFILE.links.linkedin,
    icon: Linkedin,
    external: true,
    glow: 'from-blue-500/45 via-cyan-400/35 to-violet-500/40',
  },
  {
    label: 'GitHub',
    sub: 'Repositorios',
    href: PROFILE.links.github,
    icon: Github,
    external: true,
    glow: 'from-violet-500/45 via-fuchsia-500/35 to-blue-500/40',
  },
  {
    label: 'Credly · GCP',
    sub: '6 insignias Google Cloud',
    href: PROFILE.links.credly,
    icon: Award,
    external: true,
    glow: 'from-amber-400/45 via-pink-500/35 to-violet-500/40',
  },
]

export function ContactFooterSection() {
  return (
    <footer id="contacto" className="relative pt-20 pb-14 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-25 blur-[90px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(66,133,244,0.35), rgba(168,85,247,0.45), rgba(236,72,153,0.30))',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] space-y-12">
        {/* Clean Centered Header + Circular Gemini Icons (No dividing line!) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <div className="space-y-3">
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight">
              <span className="gemini-gradient-text">Contáctame</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Disponible para oportunidades de desarrollo y crecimiento
            </p>
          </div>

          {/* Pure Circular Minimal Icons with Antigravity/Gemini Hover Glow */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
            {SOCIAL_ICONS.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={`${item.label} · ${item.sub}`}
                  className="group flex flex-col items-center gap-2.5"
                >
                  <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-200 transition-all duration-300 group-hover:scale-110 group-hover:border-white/40 group-hover:text-white overflow-hidden">
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 bg-gradient-to-tr ${item.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    />
                    <Icon className="relative z-10 h-6 w-6" />
                  </span>
                  <span className="text-xs font-medium text-slate-400 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                </a>
              )
            })}
          </div>
        </motion.div>

        {/* Grounded Footer Bar: Larger Brand & Copyright + Direct CV */}
        <div className="relative pt-8 mt-4">
          <div
            aria-hidden="true"
            className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm sm:text-[15px]">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.05] border border-white/15 font-mono-code text-xs text-violet-300">
                &lt;/&gt;
              </span>
              <span className="font-medium text-slate-200">
                © 2026{' '}
                <strong className="text-white font-semibold">
                  {PROFILE.displayFirst} {PROFILE.displaySecond}
                </strong>
                <span className="text-slate-400"> · {PROFILE.location}</span>
              </span>
            </div>

            <a
              href={PROFILE.cvUrl}
              download="CV_Israel_Ibarra_Martinez_2026.pdf"
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium text-slate-200 bg-white/[0.04] border border-white/12 hover:bg-white/[0.09] hover:border-white/25 hover:text-white transition-all"
            >
              <Download className="h-3.5 w-3.5 text-violet-300" />
              Descargar CV
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

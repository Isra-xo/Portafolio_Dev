import React, { useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  GraduationCap,
  Briefcase,
  Globe,
  Cloud,
  ExternalLink,
  GitFork,
  ChevronDown,
} from 'lucide-react'
import {
  EXPERIENCE,
  CERTIFICATIONS,
  EXTRA_CERT,
  EDUCATION,
  PROFILE,
} from '../data/portfolioData'

export function ExperienceTimelineSection() {
  const flowRef = useRef(null)
  const [showBadges, setShowBadges] = useState(false)

  const { scrollYProgress } = useScroll({
    target: flowRef,
    offset: ['start 78%', 'end 68%'],
  })

  // Fixed progress ranges so stem 1->2 illuminates cleanly first, then splits into both branches!
  const stem1Progress = useTransform(scrollYProgress, [0.05, 0.42], [0, 1])
  const branchProgress = useTransform(scrollYProgress, [0.42, 0.88], [0, 1])
  const codeLeftX = useTransform(scrollYProgress, [0, 0.5, 1], [-85, 0, -30])
  const codeRightX = useTransform(scrollYProgress, [0, 0.5, 1], [85, 0, 30])

  return (
    <section id="trayectoria" className="relative py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden">
      <div className="mx-auto max-w-[1440px] space-y-14">
        {/* Clean Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-3"
        >
          <p className="text-xs uppercase tracking-[0.22em] text-violet-300/80 font-mono-code">
            Workflow Cronológico
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
            Mi <span className="gemini-gradient-text">Trayectoria</span>
          </h2>
        </motion.div>

        {/* COMPACT, SYMMETRICAL N8N-STYLE WORKFLOW (Tec -> Drobot -> CentroGeo | Google Cloud) */}
        <div ref={flowRef} className="relative max-w-4xl mx-auto flex flex-col items-center">
          {/* Side Real Code Snippets moving on scroll */}
          <motion.span
            style={{ x: codeLeftX }}
            aria-hidden="true"
            className="hidden xl:block absolute -left-44 top-12 font-mono-code text-[11px] text-emerald-300/70 rounded-xl px-3 py-1.5 bg-white/[0.03] border border-emerald-400/20"
          >
            CREATE INDEX idx_geom USING GIST;
          </motion.span>
          <motion.span
            style={{ x: codeRightX }}
            aria-hidden="true"
            className="hidden xl:block absolute -right-44 top-52 font-mono-code text-[11px] text-amber-300/70 rounded-xl px-3 py-1.5 bg-white/[0.03] border border-amber-400/20"
          >
            gcloud run deploy --region=us-central1
          </motion.span>

          {/* NODE 01 (COMPACT N8N NODE): 2022 – Ene 2027 · ITSPR */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="antigravity-card relative z-10 w-full max-w-md rounded-2xl p-5 border-blue-400/30"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 border border-blue-400/35 text-blue-300 shadow-[0_0_20px_-6px_rgba(96,165,250,0.7)]">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono-code text-blue-300 uppercase">
                    01 · Formación
                  </span>
                  <span className="text-[11px] font-mono-code text-slate-400">
                    {EDUCATION.period}
                  </span>
                </div>
                <h3 className="text-base font-bold text-white truncate">
                  {EDUCATION.degree}
                </h3>
                <p className="text-xs text-slate-300 truncate">
                  ITSPR · {EDUCATION.extra.split('·')[0]}
                </p>
              </div>
            </div>

            <span className="hidden md:block absolute -bottom-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-blue-400 ring-4 ring-[#05060B] shadow-[0_0_12px_rgba(96,165,250,0.95)]" />
          </motion.div>

          {/* FIXED ANIMATED VERTICAL CONNECTOR 1 -> 2 (userSpaceOnUse so stroke ALWAYS illuminates!) */}
          <div className="w-full flex justify-center h-20 relative">
            <svg viewBox="0 0 100 100" className="h-full w-24 overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="stemGradFixed" gradientUnits="userSpaceOnUse" x1="50" y1="0" x2="50" y2="100">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
              </defs>
              <line
                x1="50"
                y1="0"
                x2="50"
                y2="100"
                stroke="rgba(255,255,255,0.10)"
                strokeWidth="2.5"
              />
              <motion.path
                d="M 50 0 L 50 100"
                fill="none"
                stroke="url(#stemGradFixed)"
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{
                  pathLength: stem1Progress,
                  filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.85))',
                }}
              />
            </svg>
          </div>

          {/* NODE 02 (COMPACT N8N NODE): Marzo 2025 – Presente · DROBOT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.5 }}
            className="antigravity-card relative z-10 w-full max-w-lg rounded-2xl p-5 border-violet-400/35"
          >
            <span className="hidden md:block absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-violet-400 ring-4 ring-[#05060B]" />

            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 border border-violet-400/40 text-violet-300 shadow-[0_0_20px_-6px_rgba(167,139,250,0.75)]">
                <Briefcase className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono-code text-violet-300 uppercase">
                    02 · Experiencia Profesional
                  </span>
                  <span className="text-[11px] font-mono-code text-slate-400">
                    {EXPERIENCE[0].period}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                  {EXPERIENCE[0].company} — {EXPERIENCE[0].role}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {EXPERIENCE[0].shortSummary}
                </p>
              </div>
            </div>

            <span className="hidden md:flex items-center justify-center absolute -bottom-3.5 left-1/2 -translate-x-1/2 h-6 w-6 rounded-full bg-[#0C0E18] border border-violet-400/60 text-violet-300 shadow-[0_0_14px_rgba(167,139,250,0.75)]">
              <GitFork className="h-3 w-3 rotate-180" />
            </span>
          </motion.div>

          {/* SYMMETRICAL N8N BRANCHING BEZIER SVG (Splits cleanly 50% Left / 50% Right!) */}
          <div className="hidden md:block w-full h-24 relative">
            <svg viewBox="0 0 1000 110" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="leftBranchFixed" gradientUnits="userSpaceOnUse" x1="500" y1="0" x2="250" y2="110">
                  <stop offset="0%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
                <linearGradient id="rightBranchFixed" gradientUnits="userSpaceOnUse" x1="500" y1="0" x2="750" y2="110">
                  <stop offset="0%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
              </defs>

              <path d="M 500 0 C 500 58, 250 48, 250 110" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="2.5" />
              <path d="M 500 0 C 500 58, 750 48, 750 110" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="2.5" />

              <motion.path
                d="M 500 0 C 500 58, 250 48, 250 110"
                fill="none"
                stroke="url(#leftBranchFixed)"
                strokeWidth="3.2"
                style={{
                  pathLength: branchProgress,
                  filter: 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.7))',
                }}
              />
              <motion.path
                d="M 500 0 C 500 58, 750 48, 750 110"
                fill="none"
                stroke="url(#rightBranchFixed)"
                strokeWidth="3.2"
                style={{
                  pathLength: branchProgress,
                  filter: 'drop-shadow(0 0 8px rgba(251, 191, 36, 0.7))',
                }}
              />
            </svg>
          </div>

          <div className="md:hidden h-7 w-[2px] bg-gradient-to-b from-violet-400/60 to-transparent" />

          {/* 50% / 50% SYMMETRICAL COMPACT BRANCH NODES */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {/* LEFT NODE (50%): CentroGeo GIS */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="antigravity-card relative rounded-2xl p-5 border-emerald-400/30 flex flex-col justify-between gap-4"
            >
              <span className="hidden md:block absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-[#05060B] shadow-[0_0_12px_rgba(16,185,129,0.9)]" />

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300">
                  <Globe className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono-code text-emerald-300 uppercase">
                      Rama GIS
                    </span>
                    <span className="text-[11px] font-mono-code text-slate-400">
                      {EXTRA_CERT.date}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug">
                    {EXTRA_CERT.issuer}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {EXTRA_CERT.name}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono-code">
                <span className="text-slate-400">Folio oficial</span>
                <span className="text-emerald-300">{EXTRA_CERT.folio}</span>
              </div>
            </motion.div>

            {/* RIGHT NODE (50%): Google Cloud (Exact same compact height! Click expands 6 badges cleanly) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="antigravity-card relative rounded-2xl p-5 border-amber-400/30 flex flex-col justify-between gap-4"
            >
              <span className="hidden md:block absolute -top-2 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-amber-300 ring-4 ring-[#05060B] shadow-[0_0_12px_rgba(251,191,36,0.9)]" />

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-300">
                  <Cloud className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono-code text-amber-300 uppercase">
                      Rama Cloud &amp; IA
                    </span>
                    <span className="text-[11px] font-mono-code text-slate-400">
                      Oct – Nov 2026
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white leading-snug">
                    Google Cloud · 6 Insignias
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Computing Foundations, Vertex AI, Redes Seguras, ML APIs y Compute Engine.
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowBadges((s) => !s)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:text-amber-200 cursor-pointer"
                >
                  <span>{showBadges ? 'Ocultar insignias' : 'Ver las 6 credenciales'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      showBadges ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <a
                  href={PROFILE.links.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-mono-code text-slate-300 hover:text-white"
                >
                  Credly <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* CLEAN EXPANDABLE DRAWER FOR THE 6 GOOGLE CLOUD BADGES (Keeps both branch nodes 100% symmetrical!) */}
          <AnimatePresence>
            {showBadges && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -8 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="w-full overflow-hidden mt-5"
              >
                <div className="rounded-2xl p-5 bg-[#0A0C15]/85 border border-amber-400/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {CERTIFICATIONS.map((cert) => (
                    <a
                      key={cert.name}
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl p-3 bg-white/[0.03] border border-white/[0.08] hover:border-amber-400/45 flex items-center gap-3 transition-all"
                    >
                      <img
                        src={cert.img}
                        alt={cert.name}
                        loading="lazy"
                        className="h-11 w-11 shrink-0 object-contain group-hover:scale-105 transition-transform"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white leading-snug line-clamp-2">
                          {cert.name}
                        </p>
                        <p className="mt-1 text-[10px] font-mono-code text-amber-300 inline-flex items-center gap-1">
                          {cert.date} · Verificar <ExternalLink className="h-2.5 w-2.5" />
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

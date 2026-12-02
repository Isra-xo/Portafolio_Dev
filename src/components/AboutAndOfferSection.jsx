import React, { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Workflow } from 'lucide-react'

// Authentic Core Stack (12 clean technologies -> balanced 6x2 grid!)
const TECH_ITEMS = [
  // Backend
  {
    name: 'Python',
    category: 'backend',
    color: '#3776AB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    note: 'Lenguaje principal para servicios backend, APIs asíncronas y automatización.',
  },
  {
    name: 'FastAPI',
    category: 'backend',
    color: '#009688',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg',
    note: 'APIs REST asíncronas de alto rendimiento en producción.',
  },
  {
    name: 'Django',
    category: 'backend',
    color: '#44B78B',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg',
    invert: true,
    note: 'Backend estructurado y servicios REST orientados a datos geoespaciales.',
  },
  {
    name: 'C#',
    category: 'backend',
    color: '#9B4F96',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg',
    note: 'Lógica transaccional estricta y servicios locales.',
  },
  {
    name: '.NET',
    category: 'backend',
    color: '#7C5CFF',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg',
    note: 'ASP.NET Core (.NET 10) + SignalR para operación en tiempo real.',
  },
  // Frontend & Móvil
  {
    name: 'React',
    category: 'frontend',
    color: '#61DAFB',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    note: 'Aplicaciones web SPA responsivas y paneles multi-rol.',
  },
  {
    name: 'Flutter',
    category: 'frontend',
    color: '#38BDF8',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flutter/flutter-original.svg',
    note: 'Aplicaciones nativas multiplataforma en Windows Desktop y Android.',
  },
  // Datos, Cloud & Automatización
  {
    name: 'PostgreSQL',
    category: 'cloud',
    color: '#60A5FA',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
    note: 'Bases relacionales, JSONB, control de concurrencia y PostGIS.',
  },
  {
    name: 'Docker',
    category: 'cloud',
    color: '#2496ED',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg',
    note: 'Contenerización y estandarización de entornos de despliegue.',
  },
  {
    name: 'Nginx',
    category: 'cloud',
    color: '#22C55E',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg',
    note: 'Proxy inverso y terminación TLS en servidores Linux de producción.',
  },
  {
    name: 'Google Cloud',
    category: 'cloud',
    color: '#4285F4',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg',
    note: '6 insignias oficiales verificadas en Compute, Redes, Datos ML y Vertex AI.',
  },
  {
    name: 'n8n',
    category: 'cloud',
    color: '#EA4B71',
    customIcon: Workflow,
    note: 'Orquestación de flujos automatizados, agentes IA y webhooks.',
  },
]

const CATEGORIES = [
  { id: 'all', label: 'Todas' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend & Móvil' },
  { id: 'cloud', label: 'Datos, Cloud & Automatización' },
]

export function AboutAndOfferSection() {
  const aboutRef = useRef(null)
  const [filter, setFilter] = useState('all')
  const [activeTech, setActiveTech] = useState(TECH_ITEMS[0])

  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  })

  const leftSlideX = useTransform(scrollYProgress, [0, 0.45, 1], [-80, 0, -25])
  const rightSlideX = useTransform(scrollYProgress, [0, 0.45, 1], [80, 0, 25])
  const floatOpacity = useTransform(scrollYProgress, [0.05, 0.3, 0.85, 1], [0, 1, 1, 0])

  return (
    <>
      {/* PART 1: General About Me with Side-Entering Code Chips (Compact width -> Zero Overlap!) */}
      <section
        id="sobre-mi"
        ref={aboutRef}
        className="relative py-16 sm:py-24 px-6 sm:px-10 lg:px-16 overflow-hidden"
      >
        <div className="relative mx-auto max-w-[1440px]">
          {/* Left Side Code Snippets (Asymmetric: Higher Left) */}
          <motion.div
            style={{ x: leftSlideX, opacity: floatOpacity }}
            aria-hidden="true"
            className="hidden xl:flex flex-col gap-3 absolute left-0 top-1 pointer-events-none select-none font-mono-code text-[11px]"
          >
            <span className="rounded-xl px-3.5 py-2 bg-white/[0.03] border border-blue-400/20 text-blue-300/80 whitespace-nowrap">
              async def get_reservas():
            </span>
            <span className="rounded-xl px-3.5 py-2 bg-white/[0.03] border border-violet-400/20 text-violet-300/75 ml-6 whitespace-nowrap">
              SELECT * FOR UPDATE;
            </span>
          </motion.div>

          {/* Right Side Code Snippets (Asymmetric: Lower Right) */}
          <motion.div
            style={{ x: rightSlideX, opacity: floatOpacity }}
            aria-hidden="true"
            className="hidden xl:flex flex-col items-end gap-3 absolute right-0 bottom-0 pointer-events-none select-none font-mono-code text-[11px]"
          >
            <span className="rounded-xl px-3.5 py-2 bg-white/[0.03] border border-pink-400/20 text-pink-300/80 mr-6 whitespace-nowrap">
              await hub.SendAsync(&quot;Sync&quot;);
            </span>
            <span className="rounded-xl px-3.5 py-2 bg-white/[0.03] border border-amber-400/20 text-amber-300/75 whitespace-nowrap">
              docker compose up -d
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl xl:max-w-2xl mx-auto text-center space-y-5 relative z-10"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-violet-300/80 font-mono-code">
              Sobre mí
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] text-white">
              Convirtiendo código en <span className="gemini-gradient-text">soluciones reales</span>.
            </h2>

            <div className="space-y-3.5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto">
              <p>
                Soy desarrollador de software con especialidad en Sistemas Computacionales,
                enfocado en <strong className="text-white">Backend, Automatización y Cloud</strong>.
              </p>
              <p>
                Me enfoco en construir arquitecturas limpias, mantenibles y que resuelven problemas
                operativos reales: desde plataformas web y móviles en producción hasta sistemas en
                red local e integración de agentes con IA.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PART 2: BALANCED 12-ITEM MINIMALIST STACK GRID (6x2 on desktop, smooth side-enter on mobile 2-col!) */}
      <section
        id="especialidades"
        className="relative py-16 sm:py-22 px-6 sm:px-10 lg:px-16 overflow-x-hidden"
      >
        <div className="mx-auto max-w-[1440px] space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-violet-300/80 font-mono-code mb-2">
                Herramientas &amp; Tecnologías
              </p>
              <h3 className="text-3xl sm:text-5xl font-bold tracking-tight">
                Stack <span className="gemini-gradient-text">Principal</span>
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CATEGORIES.map((c) => {
                const active = filter === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setFilter(c.id)}
                    className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                      active
                        ? 'bg-white text-[#05060B]'
                        : 'text-slate-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {c.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
            {TECH_ITEMS.map((tech, idx) => {
              const isHighlighted = filter === 'all' || tech.category === filter
              const isSelected = activeTech.name === tech.name
              const CustomIcon = tech.customIcon
              const fromLeft = idx % 2 === 0

              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, x: fromLeft ? -32 : 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: (idx % 2) * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.button
                    type="button"
                    onMouseEnter={() => setActiveTech(tech)}
                    onClick={() => setActiveTech(tech)}
                    animate={{
                      opacity: isHighlighted ? 1 : 0.2,
                      scale: isHighlighted ? 1 : 0.94,
                    }}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full group relative rounded-2xl py-5 px-3 flex flex-col items-center justify-center gap-2.5 cursor-pointer transition-all"
                    style={{
                      backgroundColor: isSelected
                        ? 'rgba(255,255,255,0.05)'
                        : 'rgba(255,255,255,0.015)',
                      border: `1px solid ${
                        isSelected ? `${tech.color}88` : 'rgba(255,255,255,0.06)'
                      }`,
                      boxShadow: isSelected ? `0 8px 28px -12px ${tech.color}80` : 'none',
                    }}
                  >
                    {tech.icon ? (
                      <img
                        src={tech.icon}
                        alt={tech.name}
                        loading="lazy"
                        className={`h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110 ${
                          tech.invert ? 'invert brightness-200' : ''
                        }`}
                      />
                    ) : (
                      <CustomIcon
                        className="h-8 w-8 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: tech.color }}
                      />
                    )}
                    <span className="text-xs font-medium text-slate-300 group-hover:text-white tracking-tight">
                      {tech.name}
                    </span>
                  </motion.button>
                </motion.div>
              )
            })}
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 pt-1">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{
                backgroundColor: activeTech.color,
                boxShadow: `0 0 10px ${activeTech.color}`,
              }}
            />
            <span className="font-semibold text-white">{activeTech.name}</span>
            <span className="text-slate-400">— {activeTech.note}</span>
          </div>
        </div>
      </section>
    </>
  )
}

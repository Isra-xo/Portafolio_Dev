import React, { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export function AntigravityCanvas({ activeAuraColor }) {
  const canvasRef = useRef(null)

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 600)
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 400)

  const smoothX = useSpring(mouseX, { stiffness: 90, damping: 24, mass: 0.4 })
  const smoothY = useSpring(mouseY, { stiffness: 90, damping: 24, mass: 0.4 })

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 30 })
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 30 })

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [mouseX, mouseY])

  // Ultra-lightweight weightless particle canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animId

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })

    const colors = [
      'rgba(96,165,250,0.34)',
      'rgba(167,139,250,0.34)',
      'rgba(244,114,182,0.26)',
      'rgba(255,255,255,0.20)',
    ]
    const particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      vy: -(Math.random() * 0.26 + 0.08),
      vx: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)],
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -8) {
          p.y = canvas.height + 8
          p.x = Math.random() * canvas.width
        }
        if (p.x < -8) p.x = canvas.width + 8
        if (p.x > canvas.width + 8) p.x = -8

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-75"
      />

      {/* GPU-accelerated lighter Gemini aura follower (uses transform x/y instead of layout left/top for silky 60fps scroll) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-0 h-[420px] w-[420px] -ml-[210px] -mt-[210px] rounded-full opacity-28 blur-[84px] will-change-transform hidden md:block"
        style={{
          x: smoothX,
          y: smoothY,
          background: activeAuraColor
            ? `radial-gradient(circle, ${activeAuraColor} 0%, rgba(124, 58, 237, 0.22) 45%, transparent 72%)`
            : 'conic-gradient(from 180deg at 50% 50%, rgba(66, 133, 244, 0.42) 0deg, rgba(168, 85, 247, 0.42) 120deg, rgba(236, 72, 153, 0.34) 240deg, rgba(251, 191, 36, 0.24) 360deg)',
        }}
      />

      {/* Soft cursor orb (GPU transform) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 h-6 w-6 -ml-3 -mt-3 rounded-full hidden lg:block mix-blend-screen will-change-transform"
        style={{
          x: ringX,
          y: ringY,
          background:
            'radial-gradient(circle, rgba(196, 181, 253, 0.55) 0%, rgba(96, 165, 250, 0.22) 60%, transparent 100%)',
        }}
      />
    </>
  )
}

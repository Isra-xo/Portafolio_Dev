import React from 'react'
import { motion } from 'framer-motion'

export function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 py-2">
      <div className="relative h-px w-full bg-white/[0.06] overflow-hidden">
        <motion.div
          initial={{ x: '-100%' }}
          whileInView={{ x: '100%' }}
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 2.4, ease: 'easeInOut' }}
          className="h-full w-1/3 bg-gradient-to-r from-transparent via-violet-400/70 to-transparent"
        />
      </div>
    </div>
  )
}

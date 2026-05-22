'use client'

import { motion } from 'framer-motion'
import { Droplet, Shield, Wind, Leaf } from 'lucide-react'

const badges = [
  { icon: Droplet, text: 'Zero Water' },
  { icon: Shield, text: 'Zero Chemicals' },
  { icon: Wind, text: 'Zero VOCs' },
  { icon: Leaf, text: 'Zero Secondary Waste' },
  { icon: Shield, text: 'Non-Abrasive' },
]

export default function ZeroWasteBand() {
  return (
    <section className="relative w-full py-20 bg-surface overflow-hidden">
      {/* Background Text */}
      <div
        className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none"
        style={{
          fontSize: 'clamp(4rem, 15vw, 12rem)',
          fontWeight: 900,
          color: 'white',
        }}
      >
        CLEAN.
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Badges Row */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
        >
          {badges.map((badge, idx) => {
            const IconComponent = badge.icon
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="orange-badge flex items-center gap-2"
              >
                <IconComponent className="w-4 h-4" />
                {badge.text}
              </motion.div>
            )
          })}
        </motion.div>

        {/* Main Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-xl sm:text-2xl text-white max-w-3xl mx-auto font-medium leading-relaxed text-balance"
        >
          Dry ice blasting is the only industrial cleaning method that leaves behind nothing but results.
        </motion.p>
      </motion.div>
    </section>
  )
}

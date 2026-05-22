'use client'

import { motion } from 'framer-motion'
import {
  Factory,
  Pill,
  Utensils,
  Wrench,
  Rocket,
  Anchor,
  Printer,
  Zap,
  Package,
} from 'lucide-react'

const industries = [
  {
    name: 'Manufacturing',
    icon: Factory,
    description: 'Precision cleaning for production lines',
    featured: true,
    grid: 'col-span-1 md:col-span-2 md:row-span-1',
  },
  {
    name: 'Pharmaceuticals',
    icon: Pill,
    description: 'FDA-regulated equipment cleaning',
    featured: true,
    grid: 'col-span-1 md:col-span-2 md:row-span-1',
  },
  {
    name: 'Food Processing',
    icon: Utensils,
    description: 'USDA-compliant sanitization',
    featured: false,
    grid: 'col-span-1',
  },
  {
    name: 'Automotive',
    icon: Wrench,
    description: 'Production equipment maintenance',
    featured: false,
    grid: 'col-span-1',
  },
  {
    name: 'Aerospace',
    icon: Rocket,
    description: 'Precision component cleaning',
    featured: false,
    grid: 'col-span-1',
  },
  {
    name: 'Power Generation',
    icon: Zap,
    description: 'Critical equipment restoration',
    featured: false,
    grid: 'col-span-1',
  },
  {
    name: 'Marine',
    icon: Anchor,
    description: 'Vessel and equipment cleaning',
    featured: false,
    grid: 'col-span-1',
  },
  {
    name: 'Printing',
    icon: Printer,
    description: 'Press and roller maintenance',
    featured: false,
    grid: 'col-span-1',
  },
  {
    name: 'Plastics',
    icon: Package,
    description: 'Injection mold cleaning',
    featured: false,
    grid: 'col-span-1',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const tileVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5 },
  },
}

export default function IndustriesGrid() {
  return (
    <section className="relative w-full py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-4">
            WHERE WE OPERATE
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white text-balance">
            Built For Every Critical Operation
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6"
        >
          {industries.map((industry, idx) => {
            const IconComponent = industry.icon
            return (
              <motion.div
                key={idx}
                variants={tileVariants}
                whileHover={{ y: -4, borderColor: 'rgba(249, 115, 22, 0.4)' }}
                className={`
                  ${industry.grid}
                  bg-surface border border-white/[0.07] rounded-xl p-6 md:p-8
                  hover:border-orange-500/40 transition-all duration-300 cursor-pointer
                  group relative overflow-hidden
                `}
              >
                {/* Hover Glow */}
                {industry.featured && (
                  <div
                    className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full opacity-0 group-hover:opacity-30 transition-opacity duration-300 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle, rgba(249, 115, 22, 0.3) 0%, transparent 70%)',
                    }}
                  />
                )}

                {/* Content */}
                <div className="relative z-10">
                  <IconComponent className="w-10 h-10 text-orange-500 mb-4 group-hover:scale-125 transition-transform duration-300" />
                  <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                    {industry.name}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed">
                    {industry.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

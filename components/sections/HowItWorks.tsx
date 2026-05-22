'use client'

import { motion } from 'framer-motion'

const steps = [
  {
    number: '01',
    title: 'Identify Downtime Source',
    description: 'Pinpoint exactly where production time is being lost',
  },
  {
    number: '02',
    title: 'Deploy Dry Ice Blasting On-Site',
    description: 'Equipment comes to your facility. No teardown required',
  },
  {
    number: '03',
    title: 'Clean In Place — Zero Shutdown',
    description: 'Active equipment cleaned without stopping production',
  },
  {
    number: '04',
    title: 'Recover Production. Preserve Revenue.',
    description: 'Uptime restored. Revenue protected. Immediately.',
  },
]

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="relative w-full py-24 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-4">
            THE PROCESS
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white text-balance">
            From Downtime to Revenue. In Four Steps.
          </h2>
        </motion.div>

        {/* Stepper */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="space-y-8"
        >
          {steps.map((step, idx) => (
            <motion.div key={idx} variants={itemVariants} className="relative flex gap-8">
              {/* Left connector line */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                  <span className="metric-type font-bold text-black text-sm">{step.number}</span>
                </div>
                {idx < steps.length - 1 && (
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: 120 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.2 }}
                    className="w-1 bg-orange-500"
                  />
                )}
              </div>

              {/* Content */}
              <div className="pt-2 pb-8">
                <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-text-secondary text-base leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Clock, Zap } from 'lucide-react'

export default function AssessmentCTA() {
  return (
    <section
      className="relative w-full py-24 bg-background overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.15) 0%, rgba(10, 10, 10, 1) 70%)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        {/* Label */}
        <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-6">
          FREE ASSESSMENT
        </p>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 text-balance">
          Find Out How Much Downtime Is{' '}
          <span className="gradient-headline">Costing You</span>
        </h2>

        {/* Subheadline */}
        <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8 leading-relaxed text-balance">
          Tell us about your operation. We&apos;ll show you exactly where the uptime is being lost.
        </p>

        {/* CTA Button */}
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button className="gradient-cta text-black font-semibold text-lg px-10 py-7 hover:shadow-[0_0_24px_rgba(249,115,22,0.4)] transition-all">
            Start My Free Revenue Assessment
          </Button>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 flex flex-col sm:flex-row justify-center gap-6 sm:gap-8"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-orange-500 flex-shrink-0" />
            <span className="text-text-secondary text-sm font-medium">No commitment required</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-orange-500 flex-shrink-0" />
            <span className="text-text-secondary text-sm font-medium">On-call answering 24/7</span>
          </div>
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-orange-500 flex-shrink-0" />
            <span className="text-text-secondary text-sm font-medium">Results in minutes</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

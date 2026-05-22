'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { User, TrendingUp, Factory, Star, Check } from 'lucide-react'

const paths = [
  {
    badge: 'New Opportunity',
    icon: User,
    title: 'Start a Business',
    stat: '$42,000 generated in 11.6 hrs',
    benefits: [
      'Low startup investment',
      'Immediate revenue opportunity',
      'Complete training included',
    ],
    testimonial: {
      company: 'HazTech Solutions',
      location: 'WV',
    },
    cta: 'Start Your Business →',
  },
  {
    badge: 'Grow Your Operation',
    icon: TrendingUp,
    title: 'Revenue Expansion',
    stat: 'Increase Revenue Per Job Without Adding Labor',
    benefits: [
      'Increase Revenue Per Job',
      'Add High-Margin Services',
      'Attract Higher-Value Clients',
      'Expand Into New Markets',
    ],
    testimonial: {
      company: 'DBR Auto Detail',
      location: 'CA',
    },
    cta: 'Expand My Services →',
  },
  {
    badge: 'Enterprise Scale',
    icon: Factory,
    title: 'Downtime Elimination',
    stat: 'Clean In Place. Zero Shutdown.',
    benefits: [
      'Convert Downtime Into Uptime',
      'Clean In Place',
      'Eliminate Manual Bottlenecks',
      'Restore Production Immediately',
    ],
    testimonial: {
      company: 'BioSpectra API',
      location: 'PA',
    },
    cta: 'Protect My Uptime →',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

export default function SelectYourPath() {
  return (
    <section id="path" className="relative w-full py-24 bg-background">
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
            WHO ARE YOU?
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4 text-balance">
            Select Your Path
          </h2>
          <div
            className="h-1 w-24 mx-auto"
            style={{
              background: 'linear-gradient(90deg, transparent, #F97316, transparent)',
            }}
          />
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {paths.map((path, idx) => {
            const IconComponent = path.icon
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -4, borderColor: 'rgba(249, 115, 22, 0.5)' }}
                className="glass-card p-8 transition-all duration-300 hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/10 group"
              >
                {/* Badge */}
                <Badge className="mb-6 bg-orange-500/10 text-orange-400 border-orange-500/30 hover:bg-orange-500/20">
                  {path.badge}
                </Badge>

                {/* Icon */}
                <IconComponent className="w-12 h-12 text-orange-500 mb-6 group-hover:scale-110 transition-transform duration-300" />

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4">{path.title}</h3>

                {/* Stat */}
                <div className="metric-type text-orange-500 text-sm font-semibold mb-6 leading-relaxed">
                  {path.stat}
                </div>

                {/* Benefits */}
                <ul className="space-y-3 mb-8">
                  {path.benefits.map((benefit, benefitIdx) => (
                    <li key={benefitIdx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span className="text-text-secondary text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Testimonial */}
                <div className="border-t border-white/[0.07] pt-6 mb-6">
                  <p className="text-text-secondary text-sm mb-2">
                    <span className="text-orange-400">"{path.testimonial.company}</span>, {path.testimonial.location}"
                  </p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <Button className="w-full bg-orange-500/10 border border-orange-500/30 text-orange-400 hover:bg-orange-500/20 font-semibold transition-all">
                  {path.cta}
                </Button>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

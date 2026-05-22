"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const badges = [
  "FDA Regulated",
  "ISO Environments",
  "DoD Facilities",
  "EPA Compliant",
  "USDA",
  "Aerospace Grade",
  "Pharmaceutical",
  "Heavy Industrial",
];

const testimonials = [
  {
    quote: "$42,000 generated in 11.6 hours during a scheduled outage",
    company: "HazTech Solutions",
    location: "WV",
  },
  {
    quote: "Expanded revenue per job without adding a single employee",
    company: "DBR Auto Detail",
    location: "CA",
  },
];

export default function SocialProof() {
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
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white text-balance">
            Trusted in Regulated and High-Risk Environments
          </h2>
        </motion.div>

        {/* Marquee Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mb-16 overflow-hidden"
        >
          <style>{`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(calc(-100% - 24px)); }
            }
            .marquee {
              animation: scroll 20s linear infinite;
            }
            .marquee:hover {
              animation-play-state: paused;
            }
          `}</style>

          <div className="marquee flex gap-6">
            {[...badges, ...badges].map((badge, idx) => (
              <div
                key={`${badge}-${Math.floor(idx / badges.length)}`}
                className="flex-shrink-0 orange-badge whitespace-nowrap"
              >
                {badge}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -4 }}
              className="glass-card p-8 border-t-2 border-orange-500 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/10"
            >
              {/* Quote Mark */}
              <Quote className="w-8 h-8 text-orange-500 mb-4" />

              {/* Quote */}
              <p className="text-white text-lg font-medium mb-6 leading-relaxed italic">
                "{testimonial.quote}"
              </p>

              {/* Attribution */}
              <div className="border-t border-white/[0.07] pt-4">
                <p className="text-white font-semibold">
                  {testimonial.company}
                </p>
                <p className="text-text-secondary text-sm">
                  {testimonial.location}
                </p>

                {/* Rating */}
                <div className="flex gap-1 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-orange-500 text-orange-500"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import AnimatedCounter from "@/components/common/AnimatedCounter";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-background pt-16"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 z-0">
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Radial Glow */}
        <div
          className="absolute top-1/2 left-1/2 w-[800px] h-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, rgba(249, 115, 22, 0.12) 0%, transparent 65%)",
            zIndex: 0,
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center py-20"
      >
        {/* Main Headline */}
        <motion.div
          variants={itemVariants}
          className="w-full max-w-4xl space-y-6 lg:max-w-6xl"
        >
          <h1 className="text-balance text-5xl font-black leading-tight sm:text-6xl lg:text-7xl lg:text-pretty">
            <span className="block text-white">Downtime Is Costing You</span>
            <span className="block gradient-headline mt-2">
              Millions. We Stop It.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed text-balance">
            Industrial dry ice blasting that eliminates teardown, recovers up to
            90% of lost production time, and converts downtime directly into
            revenue.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 mt-10 justify-center"
        >
          <Button className="gradient-cta text-black font-semibold text-base px-8 py-6 hover:orange-glow transition-all">
            See My Revenue Potential
          </Button>
          <Button
            variant="outline"
            className="border-white/30 text-white hover:border-orange-500 hover:bg-orange-500/10 hover:text-orange-300 font-semibold text-base px-8 py-6 transition-all"
          >
            What Is Dry Ice Blasting? →
          </Button>
        </motion.div>

        {/* Stat Counters */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-3xl"
        >
          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-6"
          >
            <div className="metric-type text-4xl font-bold text-orange-500">
              <AnimatedCounter end={90} />%
            </div>
            <p className="text-text-secondary text-sm mt-2">
              Production Time Recovered
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-6"
          >
            <div className="metric-type text-4xl font-bold text-orange-500">
              $<AnimatedCounter end={1800000} format="number" />
            </div>
            <p className="text-text-secondary text-sm mt-2">
              Revenue Preserved Per Outage
            </p>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="bg-white/[0.03] border border-white/[0.07] rounded-xl p-6"
          >
            <div className="metric-type text-4xl font-bold text-orange-500">
              <AnimatedCounter end={0} />
            </div>
            <p className="text-text-secondary text-sm mt-2">
              Secondary Waste Generated
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-orange-500"
        >
          <ChevronDown size={32} />
        </motion.div>
      </motion.div>
    </section>
  );
}

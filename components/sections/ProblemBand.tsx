"use client";

import { motion } from "framer-motion";

export default function ProblemBand() {
  return (
    <section className="relative w-full overflow-hidden border-y border-white/[0.07] bg-surface py-20 sm:py-24">
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:8rem_100%] opacity-40" />
      <div className="absolute left-0 top-0 h-px w-full gradient-divider" />
      <div className="absolute bottom-0 left-0 h-px w-full gradient-divider" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1fr)] lg:items-end lg:px-8"
      >
        <div className="max-w-xl">
          <p className="mb-5 text-sm font-semibold uppercase text-orange-400">
            The real constraint
          </p>
          <p className="text-xl font-medium leading-relaxed text-text-secondary sm:text-2xl">
            Most operations do not have a cleaning problem.
          </p>
        </div>

        <h2 className="max-w-3xl text-balance text-4xl font-black leading-[1.08] text-white sm:text-5xl lg:text-7xl">
          They have a{" "}
          <span className="relative inline-block text-orange-400">
            downtime
            <span className="absolute -bottom-2 left-0 h-1 w-full rounded-full bg-orange-500" />
          </span>{" "}
          problem.
        </h2>
      </motion.div>
    </section>
  );
}

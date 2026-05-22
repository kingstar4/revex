"use client";

import { motion } from "framer-motion";
import { Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/dry-ice-blasting-services" },
  { label: "Equipment", href: "/dry-ice-blasting-equipment" },
  { label: "My Path", href: "/#path" },
];

const legalItems = [
  { id: "accessibility", label: "Accessibility Statement", href: "#" },
  { id: "privacy", label: "Privacy Policy", href: "#" },
];

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-background border-t border-white/10">
      {/* Top Divider */}
      <div
        className="h-1"
        style={{
          background:
            "linear-gradient(90deg, transparent, #F97316, transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="flex items-baseline gap-2 mb-4">
              <span className="text-xl font-black text-white tracking-tighter">
                REVEX
              </span>
              <span className="text-xs font-bold text-orange-500">&trade;</span>
            </Link>
            <p className="text-xs italic text-orange-500 mb-4">
              Engineered Revenue
            </p>
            <p className="text-text-secondary text-sm leading-relaxed">
              Industrial dry ice blasting and downtime reduction solutions for
              critical operations.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Navigation
            </h3>
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-orange-500 text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {legalItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-text-secondary hover:text-orange-500 text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-4">
              Connect
            </h3>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const IconComponent = link.icon;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-secondary hover:text-orange-500 hover:border-orange-500 transition-all"
                    aria-label={link.label}
                  >
                    <IconComponent size={18} />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-white/10 pt-8 text-center"
        >
          <p className="text-text-secondary text-sm">
            &copy; 2025 Revex - Engineered Revenue LLC. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

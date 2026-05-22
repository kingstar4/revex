'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/dry-ice-blasting-services' },
    { label: 'Equipment', href: '/dry-ice-blasting-equipment' },
    { label: 'My Path', href: '/#path' },
  ]

  const isActiveLink = (href: string) => {
    if (href.includes('#')) {
      return false
    }

    return pathname === href
  }

  return (
    <motion.nav
      initial={{ backgroundColor: 'rgba(10, 10, 10, 0)' }}
      animate={{
        backgroundColor: isScrolled ? 'rgba(10, 10, 10, 0.7)' : 'rgba(10, 10, 10, 0)',
        borderBottom: isScrolled ? '1px solid rgba(249, 115, 22, 0.15)' : '1px solid transparent',
      }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 w-full z-50 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-xl font-black text-white tracking-tighter">REVEX</span>
          <span className="text-xs font-bold text-orange-500">&trade;</span>
          <span className="hidden sm:block text-xs italic text-orange-500 ml-2">Engineered Revenue</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = isActiveLink(link.href)

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'px-3 py-2 text-sm font-medium text-white hover:text-orange-500 transition-colors relative group',
                  isActive && 'text-orange-400',
                )}
              >
                {link.label}
                <span
                  className={cn(
                    'absolute bottom-0 left-3 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-[calc(100%-24px)]',
                    isActive ? 'w-[calc(100%-24px)]' : 'w-0',
                  )}
                />
              </Link>
            )
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden md:block">
          <Button
            asChild
            className="bg-gradient-to-r from-orange-500 to-orange-400 text-black font-semibold hover:from-orange-600 hover:to-orange-500 hover:shadow-[0_0_24px_rgba(249,115,22,0.4)] transition-all"
          >
            <Link href="/#contact">Get Your Revenue Assessment</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden bg-background border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-2">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href)

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'block border-l-2 border-transparent px-3 py-2 text-white transition-all hover:border-orange-500 hover:text-orange-500',
                    isActive && 'border-orange-500 bg-orange-500/10 text-orange-400',
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              )
            })}
            <Button
              asChild
              className="w-full mt-4 bg-gradient-to-r from-orange-500 to-orange-400 text-black font-semibold"
            >
              <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>
                Get Your Revenue Assessment
              </Link>
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}

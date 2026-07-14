import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaMoon, FaSun } from 'react-icons/fa'
import { navLinks, siteConfig } from '@/data/site'
import { useTheme } from '@/hooks/useTheme'
import { scrollToSection } from '@/utils'

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    scrollToSection(href)
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 glass-nav py-2.5 shadow-lg shadow-black/10">
        <nav
          className="max-w-6xl mx-auto px-4 md:px-8 flex items-center justify-between"
          aria-label="Main navigation"
        >
          <button
            onClick={() => handleNav('#home')}
            className="group flex items-center gap-2 cursor-pointer"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-saffron to-gold flex items-center justify-center text-charcoal font-display font-bold text-sm shadow-md shadow-saffron/30">
              BC
            </span>
            <span className="font-display text-lg md:text-xl font-bold text-beige group-hover:text-gold transition-colors">
              {siteConfig.name}
            </span>
          </button>

          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  className="px-3.5 py-2 text-sm text-beige/75 hover:text-gold rounded-full hover:bg-white/5 transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-beige/70 hover:text-gold hover:bg-white/5 transition-colors cursor-pointer"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            <button
              onClick={() => handleNav('#menu')}
              className="px-4 py-2 text-sm rounded-full bg-gradient-to-r from-saffron to-copper text-white font-medium shadow-md shadow-saffron/25 hover:brightness-110 transition-all cursor-pointer"
            >
              Menu
            </button>
          </div>

          <div className="flex md:hidden items-center gap-1">
            <button
              onClick={toggleTheme}
              className="p-2 text-beige hover:text-gold cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-beige hover:text-gold cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-charcoal/98 backdrop-blur-xl flex flex-col items-center justify-center gap-5 md:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.button
                key={link.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => handleNav(link.href)}
                className="font-display text-3xl text-beige hover:text-gold transition-colors cursor-pointer"
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

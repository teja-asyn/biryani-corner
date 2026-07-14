import { FaSearch } from 'react-icons/fa'
import { siteConfig } from '@/data/site'
import { scrollToSection } from '@/utils'

const links = [
  { label: 'Menu', href: '#menu' },
  { label: 'Contact', href: '#contact' },
]

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-lg border-b border-border">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => scrollToSection('#home')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-saffron to-maroon flex items-center justify-center text-cream font-display font-bold text-sm shadow-md shadow-saffron/20">
            BC
          </span>
          <div className="text-left hidden sm:block">
            <p className="font-display font-bold text-charcoal leading-tight group-hover:text-saffron transition-colors">
              {siteConfig.name}
            </p>
            <p className="text-[10px] text-muted tracking-widest uppercase">Menu</p>
          </div>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollToSection(link.href)}
              className="px-4 py-2 text-sm text-muted hover:text-saffron rounded-lg hover:bg-saffron/5 transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => scrollToSection('#menu')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron text-white text-sm font-medium shadow-md shadow-saffron/25 hover:bg-saffron-dark transition-colors cursor-pointer"
        >
          <FaSearch className="text-xs" />
          <span className="hidden sm:inline">Browse Menu</span>
          <span className="sm:hidden">Menu</span>
        </button>
      </div>
    </header>
  )
}

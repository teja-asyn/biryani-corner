import { motion } from 'framer-motion'
import { FaArrowRight, FaUtensils } from 'react-icons/fa'
import { siteConfig } from '@/data/site'
import { menuCategories, menuItems } from '@/data/menu'
import { scrollToSection } from '@/utils'

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-warm-mesh pt-24 pb-14 md:pt-28 md:pb-20">
      <div className="absolute inset-0 bg-mandala opacity-60 pointer-events-none" />
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-saffron/20 blur-3xl" />
      <div className="absolute -bottom-20 -left-16 w-64 h-64 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-14 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-gold/30 bg-white/5 text-gold text-xs tracking-[0.18em] uppercase mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-saffron animate-pulse" />
              Hyderabadi · South Indian · Australia
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-[3.4rem] font-bold text-beige leading-[1.12] mb-4"
            >
              {siteConfig.name}
              <span className="block mt-2 text-gradient-gold text-2xl sm:text-3xl md:text-4xl font-semibold">
                {siteConfig.tagline}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="text-beige/70 text-base md:text-lg max-w-xl mb-8 leading-relaxed"
            >
              Dum biryanis, Andhra curries &amp; tandoor classics — every dish and price from our
              kitchen, ready to explore in one clear menu.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={() => scrollToSection('#menu')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-saffron text-white font-medium shadow-lg shadow-saffron/30 hover:bg-saffron-dark hover:scale-[1.02] transition-all cursor-pointer"
              >
                Explore Menu <FaArrowRight className="text-sm" />
              </button>
              <button
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/50 text-gold hover:bg-gold/10 transition-all cursor-pointer"
              >
                Book a Table
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl border border-gold/25 bg-white/5 backdrop-blur-md p-6 md:p-8 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-saffron to-gold flex items-center justify-center text-charcoal">
                  <FaUtensils />
                </div>
                <div>
                  <p className="font-display text-beige text-xl">Menu at a glance</p>
                  <p className="text-beige/50 text-sm">Tap a category below to jump in</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-charcoal/40 border border-white/10 p-4 text-center">
                  <p className="font-display text-3xl text-gold">{menuItems.length}</p>
                  <p className="text-xs text-beige/55 mt-1 uppercase tracking-wider">Dishes</p>
                </div>
                <div className="rounded-2xl bg-charcoal/40 border border-white/10 p-4 text-center">
                  <p className="font-display text-3xl text-saffron">{menuCategories.length}</p>
                  <p className="text-xs text-beige/55 mt-1 uppercase tracking-wider">Categories</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {['Biryani', 'Curries', 'Tandoori', 'Thali', 'Sweets'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full text-xs text-beige/80 border border-gold/20 bg-gold/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Decorative ring — Indian spark without photos */}
            <div className="absolute -z-10 -inset-3 rounded-[2rem] border border-gold/10" />
            <div className="absolute -z-10 -inset-6 rounded-[2.5rem] border border-saffron/10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

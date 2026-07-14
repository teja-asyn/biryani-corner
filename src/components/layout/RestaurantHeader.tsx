import { FaMapMarkerAlt, FaUtensils } from 'react-icons/fa'
import { siteConfig } from '@/data/site'
import { menuCategories, menuItems } from '@/data/menu'
import { scrollToSection } from '@/utils'

export function RestaurantHeader() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-maroon-dark via-charcoal to-maroon pt-8 pb-16">
      <div className="absolute inset-0 bg-indian-pattern opacity-50" />
      <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/20 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-4 text-center">
        <p className="text-gold-light text-xs tracking-[0.25em] uppercase mb-3">
          Authentic Indian Cuisine · Australia
        </p>
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-cream mb-3">
          {siteConfig.name}
        </h1>
        <p className="text-cream/70 text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          {siteConfig.tagline} — browse our complete menu with every dish and price.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <div className="px-6 py-3 rounded-2xl bg-white/10 border border-gold/20 backdrop-blur-sm">
            <p className="font-display text-2xl text-gradient-indian font-bold">{menuItems.length}</p>
            <p className="text-cream/60 text-xs uppercase tracking-wider mt-0.5">Dishes</p>
          </div>
          <div className="px-6 py-3 rounded-2xl bg-white/10 border border-gold/20 backdrop-blur-sm">
            <p className="font-display text-2xl text-gradient-indian font-bold">{menuCategories.length}</p>
            <p className="text-cream/60 text-xs uppercase tracking-wider mt-0.5">Categories</p>
          </div>
          <div className="px-6 py-3 rounded-2xl bg-white/10 border border-gold/20 backdrop-blur-sm flex items-center gap-2">
            <FaUtensils className="text-gold text-xl" />
            <div className="text-left">
              <p className="text-cream text-sm font-medium">Hyderabadi</p>
              <p className="text-cream/60 text-xs">& South Indian</p>
            </div>
          </div>
        </div>

        <div className="ornament-line max-w-xs mx-auto mb-8" />

        <p className="text-cream/50 text-sm flex items-center justify-center gap-1.5">
          <FaMapMarkerAlt className="text-saffron" />
          {siteConfig.address}
        </p>
      </div>

      {/* Category quick links */}
      <div className="relative max-w-5xl mx-auto px-4 mt-10">
        <p className="text-center text-gold-light text-xs uppercase tracking-widest mb-4">
          Jump to a category
        </p>
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 justify-start md:justify-center">
          {menuCategories.map((cat) => {
            const count = menuItems.filter((i) => i.categoryId === cat.id).length
            return (
              <button
                key={cat.id}
                onClick={() => {
                  scrollToSection('#menu')
                  setTimeout(() => {
                    window.dispatchEvent(new CustomEvent('menu-category', { detail: cat.id }))
                  }, 300)
                }}
                className="shrink-0 px-4 py-2.5 rounded-xl bg-cream/10 border border-cream/15 text-cream text-sm hover:bg-saffron/30 hover:border-saffron/40 transition-all cursor-pointer backdrop-blur-sm"
              >
                <span className="font-medium">{cat.name}</span>
                <span className="text-cream/50 ml-1.5 text-xs">({count})</span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

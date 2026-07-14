import { useState, useMemo, useEffect, useRef, useCallback } from 'react'
import { FaSearch } from 'react-icons/fa'
import { menuCategories, menuItems } from '@/data/menu'
import { MenuItemRow } from '@/components/menu/MenuItemRow'
import { cn } from '@/utils'

type DietFilter = 'all' | 'veg' | 'non-veg'

export function MenuSection() {
  const [search, setSearch] = useState('')
  const [diet, setDiet] = useState<DietFilter>('all')
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]?.id ?? 'biryani')
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({})
  const isScrollingRef = useRef(false)

  const jumpToCategory = useCallback((id: string) => {
    isScrollingRef.current = true
    setActiveCategory(id)
    const el = sectionRefs.current[id]
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 120
      window.scrollTo({ top, behavior: 'smooth' })
    }
    setTimeout(() => {
      isScrollingRef.current = false
    }, 600)
  }, [])

  useEffect(() => {
    const onSearch = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail
      if (detail) setSearch(detail)
    }
    const onCategory = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      if (id) jumpToCategory(id)
    }
    window.addEventListener('menu-search', onSearch)
    window.addEventListener('menu-category', onCategory)
    return () => {
      window.removeEventListener('menu-search', onSearch)
      window.removeEventListener('menu-category', onCategory)
    }
  }, [jumpToCategory])

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (diet === 'veg' && !item.isVeg) return false
      if (diet === 'non-veg' && item.isVeg) return false
      if (search && !item.name.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [search, diet])

  const grouped = useMemo(() => {
    return menuCategories
      .map((cat) => ({
        category: cat,
        items: filteredItems.filter((i) => i.categoryId === cat.id),
      }))
      .filter((g) => g.items.length > 0)
  }, [filteredItems])

  useEffect(() => {
    const observers: IntersectionObserver[] = []
    for (const cat of menuCategories) {
      const el = sectionRefs.current[cat.id]
      if (!el) continue
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !isScrollingRef.current) setActiveCategory(cat.id)
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0 },
      )
      obs.observe(el)
      observers.push(obs)
    }
    return () => observers.forEach((o) => o.disconnect())
  }, [grouped])

  return (
    <section id="menu" className="py-10 md:py-14 bg-cream relative">
      <div className="absolute inset-0 bg-indian-pattern opacity-30 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <p className="text-saffron text-xs tracking-[0.2em] uppercase mb-2">Our Menu</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal mb-2">
            Complete Menu Card
          </h2>
          <p className="text-muted text-sm max-w-md mx-auto">
            All {menuItems.length} dishes with prices in AUD. Use search or pick a category to explore.
          </p>
        </div>

        {/* Sticky filters */}
        <div className="sticky top-16 z-30 mb-8 rounded-2xl bg-white border border-border shadow-sm p-4 space-y-3">
          <div className="relative">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-sm" />
            <input
              type="search"
              placeholder="Search dishes — Butter Chicken, Biryani, Naan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream border border-transparent focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/20 text-sm"
              aria-label="Search menu"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: 'All Items' },
                { id: 'veg', label: 'Vegetarian' },
                { id: 'non-veg', label: 'Non-Vegetarian' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                onClick={() => setDiet(opt.id)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border',
                  diet === opt.id
                    ? 'bg-maroon text-cream border-maroon shadow-sm'
                    : 'bg-cream text-muted border-border hover:border-saffron/40 hover:text-charcoal',
                )}
              >
                {opt.label}
              </button>
            ))}
            {search && (
              <button
                onClick={() => setSearch('')}
                className="px-4 py-2 rounded-full text-xs font-medium text-saffron border border-saffron/30 cursor-pointer hover:bg-saffron/5"
              >
                Clear search
              </button>
            )}
          </div>

          {/* Category tabs — mobile & tablet */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar pt-1 lg:hidden">
            {menuCategories.map((cat) => {
              const count = filteredItems.filter((i) => i.categoryId === cat.id).length
              if (count === 0) return null
              return (
                <button
                  key={cat.id}
                  onClick={() => jumpToCategory(cat.id)}
                  className={cn(
                    'shrink-0 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-all border',
                    activeCategory === cat.id
                      ? 'bg-saffron text-white border-saffron'
                      : 'bg-white text-muted border-border',
                  )}
                >
                  {cat.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-52">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted mb-3 px-2">
                Categories
              </p>
              <nav className="space-y-1">
                {menuCategories.map((cat) => {
                  const count = filteredItems.filter((i) => i.categoryId === cat.id).length
                  if (count === 0) return null
                  return (
                    <button
                      key={cat.id}
                      onClick={() => jumpToCategory(cat.id)}
                      className={cn(
                        'w-full text-left px-3 py-2.5 rounded-xl text-sm transition-all cursor-pointer border-l-[3px]',
                        activeCategory === cat.id
                          ? 'bg-saffron/10 text-saffron border-saffron font-semibold'
                          : 'text-muted border-transparent hover:bg-white hover:text-charcoal',
                      )}
                    >
                      {cat.name}
                      <span className="text-xs opacity-60 ml-1">({count})</span>
                    </button>
                  )
                })}
              </nav>
            </div>
          </aside>

          {/* Menu content */}
          <div className="flex-1 min-w-0 space-y-6">
            {grouped.length === 0 ? (
              <div className="bg-white rounded-2xl border border-border p-12 text-center">
                <p className="text-muted mb-4">No dishes match your filters.</p>
                <button
                  onClick={() => {
                    setSearch('')
                    setDiet('all')
                  }}
                  className="text-saffron font-semibold text-sm cursor-pointer hover:underline"
                >
                  Reset all filters
                </button>
              </div>
            ) : (
              grouped.map(({ category, items }) => (
                <div
                  key={category.id}
                  ref={(el) => {
                    sectionRefs.current[category.id] = el
                  }}
                  className="bg-white rounded-2xl border border-border shadow-sm overflow-hidden"
                >
                  <div className="px-5 py-4 bg-gradient-to-r from-maroon-dark to-charcoal text-cream">
                    <h3 className="font-display text-xl font-semibold">{category.name}</h3>
                    <p className="text-cream/60 text-xs mt-1">{category.description}</p>
                    <p className="text-gold-light text-xs mt-2 font-medium">
                      {items.length} item{items.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="px-5">
                    {items.map((item) => (
                      <MenuItemRow key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

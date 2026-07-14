import { formatPrice, getSpiceLabel, cn } from '@/utils'
import type { MenuItem } from '@/types'
import { FaLeaf, FaDrumstickBite, FaStar, FaAward } from 'react-icons/fa'

interface MenuListRowProps {
  item: MenuItem
}

export function MenuListRow({ item }: MenuListRowProps) {
  return (
    <article className="group flex items-start gap-3 py-3.5 px-1 border-b border-beige-dark/50 dark:border-white/5 last:border-0 hover:bg-saffron/[0.03] dark:hover:bg-gold/5 rounded-lg transition-colors">
      <span
        className={cn(
          'mt-1.5 w-2.5 h-2.5 rounded-sm border-2 shrink-0',
          item.isVeg ? 'border-emerald bg-emerald/20' : 'border-maroon bg-maroon/20',
        )}
        title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        aria-label={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h4 className="font-medium text-charcoal dark:text-beige text-sm md:text-[0.95rem] group-hover:text-saffron transition-colors">
            {item.name}
          </h4>
          <span className="menu-dot-lead flex-1 min-w-[1.5rem] hidden sm:block text-charcoal dark:text-beige" />
          <span className="font-accent text-base text-saffron font-semibold whitespace-nowrap tabular-nums">
            {formatPrice(item.price)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-1.5">
          <span
            className={cn(
              'inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide',
              item.isVeg ? 'text-emerald' : 'text-maroon',
            )}
          >
            {item.isVeg ? <FaLeaf /> : <FaDrumstickBite />}
            {item.isVeg ? 'Veg' : 'Non-Veg'}
          </span>
          {item.spiceLevel > 0 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-saffron/10 text-saffron">
              {getSpiceLabel(item.spiceLevel)}
            </span>
          )}
          {item.isPopular && (
            <span className="inline-flex items-center gap-0.5 text-[10px] text-gold font-medium">
              <FaStar /> Popular
            </span>
          )}
          {item.isChefRecommendation && (
            <span className="inline-flex items-center gap-0.5 text-[10px] text-copper font-medium">
              <FaAward /> Chef&apos;s pick
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

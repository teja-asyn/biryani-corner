import { FaStar, FaAward } from 'react-icons/fa'
import type { MenuItem } from '@/types'
import { formatPrice, getSpiceLabel } from '@/utils'
import { VegBadge } from '@/components/menu/VegBadge'

interface MenuItemRowProps {
  item: MenuItem
}

export function MenuItemRow({ item }: MenuItemRowProps) {
  return (
    <article className="group py-4 border-b border-border/80 last:border-0">
      <div className="flex items-start gap-3">
        <VegBadge isVeg={item.isVeg} />

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h4 className="font-medium text-[15px] text-charcoal leading-snug group-hover:text-saffron transition-colors">
              {item.name}
            </h4>
            <span
              className="hidden sm:block flex-1 min-w-[2rem] border-b border-dotted border-muted/30 mb-1"
              aria-hidden
            />
            <span className="font-display text-base font-semibold text-maroon tabular-nums whitespace-nowrap">
              {formatPrice(item.price)}
            </span>
          </div>

          <p className="text-muted text-xs leading-relaxed mt-1.5 line-clamp-2">
            {item.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-2">
            {item.spiceLevel > 0 && (
              <span className="text-[10px] font-medium text-saffron bg-saffron/10 px-2 py-0.5 rounded-full">
                {getSpiceLabel(item.spiceLevel)}
              </span>
            )}
            {item.isPopular && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gold bg-gold/10 px-2 py-0.5 rounded-full">
                <FaStar className="text-[8px]" /> Popular
              </span>
            )}
            {item.isChefRecommendation && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-maroon bg-maroon/10 px-2 py-0.5 rounded-full">
                <FaAward className="text-[8px]" /> Chef&apos;s Pick
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

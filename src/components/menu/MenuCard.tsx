import { motion } from 'framer-motion'
import { cn, formatPrice, getSpiceLabel } from '@/utils'
import type { MenuItem } from '@/types'
import { FaLeaf, FaDrumstickBite, FaFire, FaStar, FaAward } from 'react-icons/fa'

interface MenuCardProps {
  item: MenuItem
  index?: number
  compact?: boolean
}

const spiceColors = ['text-emerald', 'text-gold', 'text-saffron', 'text-maroon']

export function MenuCard({ item, index = 0, compact = false }: MenuCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className={cn(
        'group relative overflow-hidden rounded-lg bg-white dark:bg-charcoal-light shadow-md hover:shadow-xl transition-shadow duration-500',
        compact ? 'p-4' : 'p-0',
      )}
    >
      {!compact && (
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-charcoal via-maroon-dark to-saffron-dark">
          <div className="absolute inset-0 bg-pattern-indian opacity-30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-display text-6xl text-gold/20 group-hover:scale-110 transition-transform duration-700">
              {item.isVeg ? '🌿' : '🍖'}
            </span>
          </div>
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            <span
              className={cn(
                'inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
                item.isVeg
                  ? 'bg-emerald/90 text-white'
                  : 'bg-maroon/90 text-white',
              )}
            >
              {item.isVeg ? <FaLeaf /> : <FaDrumstickBite />}
              {item.isVeg ? 'Veg' : 'Non-Veg'}
            </span>
            {item.spiceLevel > 0 && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-charcoal/80 text-beige">
                <FaFire className={spiceColors[item.spiceLevel]} />
                {getSpiceLabel(item.spiceLevel)}
              </span>
            )}
          </div>
          <div className="absolute top-3 right-3 flex flex-col gap-1">
            {item.isPopular && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-gold text-charcoal">
                <FaStar /> Popular
              </span>
            )}
            {item.isChefRecommendation && (
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-saffron text-white">
                <FaAward /> Chef&apos;s Pick
              </span>
            )}
          </div>
        </div>
      )}

      <div className={cn('p-5', compact && 'p-0')}>
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-lg md:text-xl font-semibold text-charcoal dark:text-beige group-hover:text-saffron transition-colors">
            {item.name}
          </h3>
          <span className="font-accent text-lg text-gold whitespace-nowrap font-semibold">
            {formatPrice(item.price)}
          </span>
        </div>
        {!compact && (
          <p className="text-sm text-charcoal/60 dark:text-beige/60 leading-relaxed line-clamp-2">
            {item.description}
          </p>
        )}
        {compact && (
          <div className="flex flex-wrap gap-2 mt-2">
            <span className={cn('text-xs', item.isVeg ? 'text-emerald' : 'text-maroon')}>
              {item.isVeg ? '● Veg' : '● Non-Veg'}
            </span>
            {item.spiceLevel > 0 && (
              <span className="text-xs text-saffron">● {getSpiceLabel(item.spiceLevel)}</span>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

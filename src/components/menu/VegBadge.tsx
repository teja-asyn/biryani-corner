import { cn } from '@/utils'

interface VegBadgeProps {
  isVeg: boolean
  size?: 'sm' | 'md'
}

/** Classic Swiggy / Zomato veg & non-veg indicator */
export function VegBadge({ isVeg, size = 'md' }: VegBadgeProps) {
  const dim = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  const dot = size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-sm border-2 shrink-0',
        dim,
        isVeg ? 'border-veg' : 'border-nonveg',
      )}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span className={cn('rounded-full', dot, isVeg ? 'bg-veg' : 'bg-nonveg')} />
    </span>
  )
}

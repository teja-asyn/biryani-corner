import { motion } from 'framer-motion'
import { cn } from '@/utils'

interface SectionHeadingProps {
  subtitle?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center mx-auto max-w-3xl',
        className,
      )}
    >
      {subtitle && (
        <span
          className={cn(
            'font-accent text-lg md:text-xl tracking-[0.2em] uppercase mb-3 block',
            light ? 'text-gold' : 'text-saffron',
          )}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={cn(
          'font-display text-3xl md:text-5xl lg:text-6xl font-semibold leading-tight',
          light ? 'text-beige' : 'text-charcoal dark:text-beige',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base md:text-lg leading-relaxed',
            light ? 'text-beige/70' : 'text-charcoal/60 dark:text-beige/60',
          )}
        >
          {description}
        </p>
      )}
      <div
        className={cn(
          'mt-6 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent',
          align === 'center' && 'mx-auto',
        )}
      />
    </motion.div>
  )
}

import { motion } from 'framer-motion'
import { Button } from '@/components/common/Button'
import { scrollToSection } from '@/utils'

export function ExperienceCTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1482049016688-2d792e654b21?w=1920&q=80"
          alt="Elegant restaurant dining experience"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-charcoal/85" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-accent text-gold tracking-[0.3em] uppercase text-sm mb-4 block"
        >
          The Royal Experience
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-5xl font-bold text-beige mb-6"
        >
          Dine Like Royalty
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-beige/60 text-lg mb-10 max-w-2xl mx-auto"
        >
          Immerse yourself in an atmosphere of Mughal-inspired elegance. Candlelit tables,
          traditional music, and the aroma of saffron and spices — an unforgettable evening awaits.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <Button variant="secondary" size="lg" onClick={() => scrollToSection('#contact')}>
            Reserve Your Table
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

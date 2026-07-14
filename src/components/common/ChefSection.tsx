import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/common/SectionHeading'

export function ChefSection() {
  return (
    <section className="py-24 md:py-32 bg-off-white dark:bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-lg overflow-hidden aspect-[3/4] max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80"
                alt="Head Chef at Biryani Corner"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 md:right-8 bg-gold text-charcoal px-6 py-3 rounded-lg shadow-lg">
              <p className="font-accent text-sm tracking-wider uppercase">Executive Chef</p>
              <p className="font-display text-xl font-bold">Chef Ravi Kumar</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading
              subtitle="Meet Our Chef"
              title="Crafted by Masters"
              description=""
              align="left"
            />
            <p className="text-charcoal/70 dark:text-beige/70 leading-relaxed mb-4">
              With over 25 years of culinary mastery honed in the royal kitchens of Hyderabad,
              Chef Ravi Kumar brings an unwavering commitment to authenticity. Trained under
              legendary biryani artisans, he leads our kitchen with passion and precision.
            </p>
            <p className="text-charcoal/70 dark:text-beige/70 leading-relaxed">
              Every recipe at Biryani Corner carries his personal touch — from the precise
              layering of dum biryani to the delicate balance of spices in our signature curries.
              His philosophy is simple: honour tradition, never compromise on quality.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

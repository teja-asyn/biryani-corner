import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/common/SectionHeading'
import { whyChooseUs } from '@/data/site'
import { FaGem, FaSeedling, FaUserTie, FaFireAlt } from 'react-icons/fa'

const icons = [FaGem, FaSeedling, FaUserTie, FaFireAlt]

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-off-white dark:bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          subtitle="The Biryani Corner Difference"
          title="Why Choose Us"
          description="What sets us apart in a city full of Indian restaurants."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyChooseUs.map((item, i) => {
            const Icon = icons[i] ?? FaGem
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="text-center p-8 rounded-lg bg-white dark:bg-charcoal-light shadow-md hover:shadow-xl transition-shadow duration-500"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-saffron/20 to-gold/20 flex items-center justify-center">
                  <Icon className="text-2xl text-saffron" />
                </div>
                <h3 className="font-display text-xl font-semibold text-charcoal dark:text-beige mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-charcoal/60 dark:text-beige/60 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

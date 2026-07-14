import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/common/SectionHeading'
import { FaAward } from 'react-icons/fa'
import { awards } from '@/data/site'

export function Awards() {
  return (
    <section className="py-20 bg-gradient-to-r from-maroon-dark via-charcoal to-maroon-dark">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-8">
          {awards.map((award, i) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center p-8"
            >
              <FaAward className="text-4xl text-gold mx-auto mb-4" />
              <p className="font-accent text-gold tracking-wider uppercase text-sm mb-2">
                {award.year}
              </p>
              <h3 className="font-display text-xl font-semibold text-beige mb-2">
                {award.title}
              </h3>
              <p className="text-beige/50 text-sm">{award.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

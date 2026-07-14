import { motion } from 'framer-motion'
import { FaFire, FaLeaf, FaPepperHot } from 'react-icons/fa'

const pillars = [
  {
    icon: FaFire,
    title: 'Dum tradition',
    text: 'Sealed handis, slow heat, fragrant basmati — the Hyderabadi way.',
  },
  {
    icon: FaPepperHot,
    title: 'Fresh masalas',
    text: 'Spices ground in-house for depth you can taste in every bite.',
  },
  {
    icon: FaLeaf,
    title: 'Veg & non-veg',
    text: 'From Gobi 65 Biryani to Gongura Mutton — something for every table.',
  },
]

export function About() {
  return (
    <section id="about" className="relative py-12 md:py-16 bg-off-white dark:bg-charcoal overflow-hidden">
      <div className="absolute inset-0 bg-mandala opacity-40 dark:opacity-20 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-accent text-saffron tracking-[0.2em] uppercase text-sm mb-2">Our kitchen</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal dark:text-beige mb-3">
            Modern hospitality, classic Indian soul
          </h2>
          <p className="text-charcoal/65 dark:text-beige/65 text-sm md:text-base leading-relaxed">
            Biryani Corner brings Hyderabad and South India to Australia — clear menu, honest prices,
            and flavours that feel like home.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 md:gap-5">
          {pillars.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-2xl p-5 md:p-6 bg-white dark:bg-charcoal-light border border-beige-dark/80 dark:border-white/5 shadow-sm hover:shadow-lg hover:border-gold/40 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-saffron/15 to-gold/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <item.icon className="text-saffron text-xl" />
              </div>
              <h3 className="font-display text-xl text-charcoal dark:text-beige mb-2">{item.title}</h3>
              <p className="text-sm text-charcoal/60 dark:text-beige/60 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

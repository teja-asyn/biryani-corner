import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '@/data/site'

const contactCards = [
  {
    icon: FaPhone,
    label: 'Phone',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    accent: 'from-saffron/20 to-saffron/5 text-saffron',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: 'Message to order',
    href: `https://wa.me/${siteConfig.whatsapp}`,
    accent: 'from-emerald/20 to-emerald/5 text-emerald',
    external: true,
  },
  {
    icon: FaEnvelope,
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    accent: 'from-gold/20 to-gold/5 text-gold',
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Address',
    value: siteConfig.address,
    accent: 'from-maroon/15 to-maroon/5 text-maroon',
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-12 md:py-16 bg-off-white dark:bg-charcoal relative overflow-hidden">
      <div className="absolute inset-0 bg-mandala opacity-30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 md:px-8">
        <div className="text-center mb-8">
          <p className="font-accent text-saffron tracking-[0.2em] uppercase text-sm mb-2">Visit us</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal dark:text-beige mb-2">
            Contact &amp; orders
          </h2>
          <p className="text-charcoal/60 dark:text-beige/60 text-sm">
            Call, WhatsApp, or drop by — we&apos;re happy to help.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {contactCards.map((item, i) => {
            const Icon = item.icon
            const className =
              'block h-full rounded-2xl p-5 bg-white dark:bg-charcoal-light border border-beige-dark/70 dark:border-white/8 hover:border-gold/40 hover:shadow-md transition-all'
            const inner = (
              <>
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center mb-3`}
                >
                  <Icon />
                </div>
                <p className="text-[10px] uppercase tracking-wider text-charcoal/45 dark:text-beige/45 mb-1">
                  {item.label}
                </p>
                <p className="text-sm font-medium text-charcoal dark:text-beige leading-snug break-words">
                  {item.value}
                </p>
              </>
            )

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                {item.href ? (
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className={className}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={className}>{inner}</div>
                )}
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl p-5 md:p-6 bg-gradient-to-r from-charcoal via-maroon-dark to-charcoal text-beige border border-gold/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <FaClock className="text-gold" />
            <h3 className="font-display text-xl">Opening hours</h3>
          </div>
          <ul className="grid sm:grid-cols-3 gap-3 text-sm">
            {siteConfig.openingHours.map((h) => (
              <li
                key={h.day}
                className="rounded-xl bg-white/5 border border-white/10 px-4 py-3"
              >
                <p className="text-beige/90 font-medium">{h.day}</p>
                <p className="text-gold/90 mt-1">{h.hours}</p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}

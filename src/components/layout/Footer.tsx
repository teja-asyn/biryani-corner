import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import { siteConfig } from '@/data/site'

export function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-cream/80 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-indian-pattern opacity-20 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="font-display text-2xl text-cream mb-2">Visit Biryani Corner</h2>
          <p className="text-cream/50 text-sm">We&apos;d love to welcome you</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="rounded-2xl bg-white/5 border border-gold/15 p-5 space-y-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-3 text-cream hover:text-gold transition-colors"
            >
              <FaPhone className="text-saffron" />
              <span>{siteConfig.phone}</span>
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 text-cream hover:text-gold transition-colors break-all"
            >
              <FaEnvelope className="text-saffron" />
              <span>{siteConfig.email}</span>
            </a>
            <p className="flex items-start gap-3 text-cream/70 text-sm">
              <FaMapMarkerAlt className="text-saffron shrink-0 mt-0.5" />
              {siteConfig.address}
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 border border-gold/15 p-5">
            <p className="flex items-center gap-2 text-gold-light font-medium mb-3">
              <FaClock /> Opening Hours
            </p>
            <ul className="space-y-2 text-sm text-cream/70">
              {siteConfig.openingHours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-cream/50">{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-center text-cream/30 text-xs">
          &copy; {new Date().getFullYear()} {siteConfig.name} · Menu prices in AUD
        </p>
      </div>
    </footer>
  )
}

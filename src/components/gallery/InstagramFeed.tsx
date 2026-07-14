import { motion } from 'framer-motion'
import { FaInstagram } from 'react-icons/fa'
import { siteConfig } from '@/data/site'

const instagramImages = [
  'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=400&q=80',
  'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&q=80',
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&q=80',
  'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400&q=80',
  'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&q=80',
  'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=400&q=80',
]

export function InstagramFeed() {
  return (
    <section className="py-20 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <motion.a
          href={siteConfig.instagram}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 text-gold hover:text-gold-light transition-colors mb-10"
        >
          <FaInstagram className="text-3xl" />
          <span className="font-accent text-xl tracking-wider">@biryanicorner</span>
        </motion.a>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {instagramImages.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.05 }}
              className="aspect-square overflow-hidden rounded-lg"
            >
              <img
                src={src}
                alt={`Biryani Corner Instagram post ${i + 1}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

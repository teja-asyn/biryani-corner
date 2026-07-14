import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/common/SectionHeading'
import { galleryImages } from '@/data/site'

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All')
  const categories = ['All', ...new Set(galleryImages.map((img) => img.category))]

  const filtered =
    activeFilter === 'All'
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter)

  return (
    <section id="gallery" className="py-24 md:py-32 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          subtitle="Visual Feast"
          title="Gallery"
          description="A glimpse into the artistry, ambiance, and flavours that define Biryani Corner."
          light
        />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm transition-all duration-300 cursor-pointer ${
                activeFilter === cat
                  ? 'bg-gold text-charcoal'
                  : 'text-beige/60 hover:text-gold'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className={`relative overflow-hidden rounded-lg group cursor-pointer ${
                i === 0 ? 'col-span-2 row-span-2' : ''
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-beige text-sm font-medium">{img.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

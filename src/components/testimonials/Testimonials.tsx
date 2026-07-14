import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import { SectionHeading } from '@/components/common/SectionHeading'
import { testimonials } from '@/data/site'

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-beige/50 dark:bg-charcoal-light bg-pattern-indian">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          subtitle="Guest Experiences"
          title="What Our Guests Say"
          description="Stories from those who have experienced the royal taste of Biryani Corner."
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.id}>
              <motion.div
                whileHover={{ y: -4 }}
                className="bg-white dark:bg-charcoal rounded-lg p-8 shadow-md h-full flex flex-col"
              >
                <FaQuoteLeft className="text-gold/30 text-3xl mb-4" />
                <p className="text-charcoal/70 dark:text-beige/70 leading-relaxed flex-1 mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <FaStar key={i} className="text-gold text-sm" />
                  ))}
                </div>
                <div>
                  <p className="font-display font-semibold text-charcoal dark:text-beige">
                    {t.name}
                  </p>
                  <p className="text-sm text-charcoal/50 dark:text-beige/50">{t.role}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-12 text-center">
          <p className="text-charcoal/50 dark:text-beige/50 text-sm mb-2">Google Reviews</p>
          <div className="flex items-center justify-center gap-2">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="text-gold" />
              ))}
            </div>
            <span className="font-display text-2xl font-bold text-charcoal dark:text-beige">4.8</span>
            <span className="text-charcoal/50 dark:text-beige/50">/ 5.0</span>
          </div>
        </div>
      </div>
    </section>
  )
}

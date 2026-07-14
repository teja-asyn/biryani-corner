import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectCoverflow } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-coverflow'
import { SectionHeading } from '@/components/common/SectionHeading'
import { MenuCard } from '@/components/menu/MenuCard'
import { signatureDishes } from '@/data/menu'

export function SignatureDishes() {
  return (
    <section className="py-24 md:py-32 bg-charcoal text-beige overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <SectionHeading
          subtitle="Chef's Selection"
          title="Signature Dishes"
          description="Handpicked creations that define the Biryani Corner experience — each one a masterpiece of flavour."
          light
        />

        <Swiper
          modules={[Autoplay, Pagination, EffectCoverflow]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView={1.2}
          coverflowEffect={{ rotate: 0, stretch: 0, depth: 100, modifier: 2, slideShadows: false }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {signatureDishes.map((item, i) => (
            <SwiperSlide key={item.id} className="!h-auto">
              <MenuCard item={item} index={i} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}

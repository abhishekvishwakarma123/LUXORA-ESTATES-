import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';
import { SafeImage } from './SafeImage';

export const TestimonialsSlider: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section className="py-20 lg:py-24 bg-[#101C2C] text-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-3">
              Client Perspectives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-tight [text-wrap:balance]">
              What Our Clients Say.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous testimonial"
              className="w-11 h-11 border border-white/20 text-white hover:border-[#C6A66B] hover:text-[#C6A66B] flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next testimonial"
              className="w-11 h-11 border border-white/20 text-white hover:border-[#C6A66B] hover:text-[#C6A66B] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 5500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            el: '.testimonial-swiper-pagination',
            clickable: true,
          }}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 24 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="luxora-dark-carousel"
        >
          {TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.id} className="h-auto">
              <article className="bg-white/[0.04] border border-white/10 p-7 sm:p-9 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-1 text-[#C6A66B]" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-[#C6A66B]" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-[#C6A66B]/40" />
                  </div>

                  <p className="font-display text-xl sm:text-2xl text-white/95 leading-relaxed mb-8">
                    “{item.quote}”
                  </p>
                </div>

                <div className="flex items-center gap-4 pt-5 border-t border-white/10">
                  <div className="w-12 h-12 overflow-hidden bg-white/10 shrink-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      fallbackTitle={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                    <p className="text-xs text-white/65 truncate">{item.designation}</p>
                    <p className="text-[11px] text-[#C6A66B] mt-0.5 truncate">
                      {item.propertyAcquired} · {item.city}
                    </p>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="testimonial-swiper-pagination flex items-center gap-2 mt-8" />
      </div>
    </section>
  );
};

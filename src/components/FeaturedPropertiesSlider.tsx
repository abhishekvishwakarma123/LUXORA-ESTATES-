import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PROPERTIES } from '../data/mockData';
import { PropertyCard } from './PropertyCard';

export const FeaturedPropertiesSlider: React.FC = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const featuredList = PROPERTIES.slice(0, 8);

  return (
    <section className="py-20 lg:py-24 bg-[#F7F5F0]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
              Curated Portfolio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-tight [text-wrap:balance]">
              Exceptional Properties, Selected for You.
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => swiperRef.current?.slidePrev()}
                aria-label="Previous featured properties"
                className="w-11 h-11 border border-[#101C2C]/20 bg-white text-[#101C2C] hover:border-[#C6A66B] hover:bg-[#101C2C] hover:text-white flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => swiperRef.current?.slideNext()}
                aria-label="Next featured properties"
                className="w-11 h-11 border border-[#101C2C]/20 bg-white text-[#101C2C] hover:border-[#C6A66B] hover:bg-[#101C2C] hover:text-white flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              to="/properties"
              className="hidden sm:inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#101C2C] hover:text-[#A6864C] transition-colors whitespace-nowrap"
            >
              <span>View All ({PROPERTIES.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          grabCursor={true}
          pagination={{
            el: '.featured-swiper-pagination',
            clickable: true,
          }}
          breakpoints={{
            640: { slidesPerView: 1.4, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 24 },
            1140: { slidesPerView: 3, spaceBetween: 28 },
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          className="luxora-carousel pb-4"
        >
          {featuredList.map((property) => (
            <SwiperSlide key={property.id} className="h-auto">
              <PropertyCard property={property} />
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mt-8 flex items-center justify-between">
          <div className="featured-swiper-pagination flex items-center gap-2" />
          <Link
            to="/properties"
            className="sm:hidden inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#101C2C]"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';
import { SafeImage } from './SafeImage';

export const HeroSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressKey, setProgressKey] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <section
      aria-label="Featured luxury estates showcase"
      className="relative w-full h-[85vh] min-h-[580px] max-h-[880px] bg-[#101C2C] overflow-hidden"
    >
      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={900}
        loop={true}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        pagination={{
          el: '.hero-swiper-pagination',
          clickable: true,
        }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
          setProgressKey((k) => k + 1);
        }}
        className="luxora-hero-swiper w-full h-full"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isCurrent = activeIndex === index;
          return (
            <SwiperSlide key={slide.id} className="relative w-full h-full">
              <div className="relative w-full h-full">
                <SafeImage
                  src={slide.image}
                  alt={slide.headline}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  className={`w-full h-full object-cover transition-transform duration-[6500ms] ease-out ${
                    isCurrent ? 'scale-[1.04]' : 'scale-100'
                  }`}
                />

                {/* Contrast Scrim for WCAG AA Legibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#101C2C]/85 via-[#101C2C]/45 to-[#101C2C]/20" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/75 via-transparent to-[#101C2C]/45" />

                {/* Editorial Hero Copy */}
                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
                    <div
                      className={`max-w-2xl transition-all duration-700 ${
                        isCurrent
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 translate-y-4'
                      }`}
                    >
                      <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] text-[#C6A66B] mb-4">
                        {slide.kicker}
                      </p>

                      <h1 className="font-display text-white font-semibold leading-[1.06] tracking-tight text-[clamp(2.4rem,4.5vw,4.25rem)] [text-wrap:balance] mb-5">
                        {slide.headline}
                      </h1>

                      <p className="text-base sm:text-lg text-white/85 font-normal leading-relaxed max-w-xl mb-8">
                        {slide.subheading}
                      </p>

                      <div className="flex flex-wrap items-center gap-4">
                        <Link
                          to={slide.ctaRoute}
                          className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#C6A66B] text-[#101C2C] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#d4b67d] transition-colors whitespace-nowrap"
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>

                        <Link
                          to="/projects"
                          className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/35 text-white text-xs font-semibold uppercase tracking-[0.16em] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors whitespace-nowrap"
                        >
                          <span>Marquee Projects</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* Bottom Slider Navigation, Pagination & Progress Bar */}
      <div className="absolute bottom-20 lg:bottom-24 inset-x-0 z-10 pointer-events-none">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-5 pointer-events-auto">
            <span className="text-xs font-medium text-white/80 tabular-nums tracking-widest">
              0{activeIndex + 1} / 0{HERO_SLIDES.length}
            </span>
            <div className="hero-swiper-pagination flex items-center gap-2" />
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous hero slide"
              className="w-11 h-11 border border-white/25 bg-[#101C2C]/45 backdrop-blur-sm text-white hover:border-[#C6A66B] hover:text-[#C6A66B] flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next hero slide"
              className="w-11 h-11 border border-white/25 bg-[#101C2C]/45 backdrop-blur-sm text-white hover:border-[#C6A66B] hover:text-[#C6A66B] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Autoplay Progress Line */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] bg-white/15 z-10">
        <div
          key={progressKey}
          className="h-full bg-[#C6A66B] origin-left animate-[heroProgress_6s_linear_forwards]"
        />
      </div>

      <style>{`
        @keyframes heroProgress {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
      `}</style>
    </section>
  );
};

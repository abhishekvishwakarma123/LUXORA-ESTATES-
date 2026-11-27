import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_CARDS } from '../data/mockData';
import { SafeImage } from './SafeImage';

export const PropertyCategories: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-white border-y border-[#101C2C]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
              Asset Classes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-tight [text-wrap:balance]">
              Explore by Property Category
            </h2>
          </div>
          <p className="text-sm text-[#222222]/70 max-w-md leading-relaxed">
            From sea-facing simplexes in South Mumbai to LEED-Platinum headquarters in BKC and
            bespoke coastal sanctuaries.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.title}
              to={`/properties?category=${encodeURIComponent(cat.title)}`}
              className="group relative aspect-[4/3] overflow-hidden bg-[#101C2C] block"
            >
              <SafeImage
                src={cat.image}
                alt={cat.title}
                fallbackTitle={cat.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101C2C]/90 via-[#101C2C]/35 to-[#101C2C]/15 group-hover:from-[#101C2C]/95 transition-colors" />

              <div className="absolute inset-0 p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#C6A66B]">
                  <span>{cat.countLabel}</span>
                  <span className="w-9 h-9 border border-white/25 bg-[#101C2C]/40 flex items-center justify-center text-white group-hover:bg-[#C6A66B] group-hover:text-[#101C2C] group-hover:border-[#C6A66B] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white mb-1">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80">{cat.subtitle}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

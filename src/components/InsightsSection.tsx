import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INSIGHTS } from '../data/mockData';
import { SafeImage } from './SafeImage';

export const InsightsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F7F5F0]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
              Editorial Journal
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-tight [text-wrap:balance]">
              Latest Insights &amp; Market Intelligence
            </h2>
          </div>

          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#101C2C] hover:text-[#A6864C] transition-colors whitespace-nowrap"
          >
            <span>All Articles</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSIGHTS.map((article) => (
            <article
              key={article.id}
              className="group bg-white border border-[#101C2C]/10 flex flex-col"
            >
              <Link
                to={`/insights/${article.slug}`}
                className="block aspect-[4/3] overflow-hidden bg-[#101C2C]/10"
              >
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  fallbackTitle={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>

              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#222222]/60 mb-2.5">
                    <span className="text-[#A6864C] font-semibold">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>

                  <Link to={`/insights/${article.slug}`}>
                    <h3 className="font-display text-xl font-semibold text-[#101C2C] group-hover:text-[#A6864C] transition-colors leading-snug mb-2.5">
                      {article.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-[#222222]/75 leading-relaxed mb-5 line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  to={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#101C2C] hover:text-[#A6864C] transition-colors pt-3 border-t border-[#101C2C]/10"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

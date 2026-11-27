import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { INSIGHTS } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';

export const InsightsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const activeArticle = useMemo(
    () => (slug ? INSIGHTS.find((a) => a.slug === slug) : null),
    [slug]
  );

  const categories = ['All', 'Investment Guide', 'Home Buying Tips', 'Market Insights', 'Luxury Living'];

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return INSIGHTS;
    return INSIGHTS.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  if (activeArticle) {
    const related = INSIGHTS.filter((a) => a.id !== activeArticle.id);
    return (
      <div className="pt-20 bg-[#F7F5F0] min-h-screen">
        <div className="bg-white border-b border-[#101C2C]/10 py-10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A6864C] hover:text-[#101C2C] mb-6"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Editorial Journal</span>
            </Link>

            <div className="flex items-center gap-2 text-xs text-[#222222]/65 mb-3">
              <span className="text-[#A6864C] font-semibold">{activeArticle.category}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.date}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#101C2C] leading-tight mb-4 [text-wrap:balance]">
              {activeArticle.title}
            </h1>
            <p className="text-sm text-[#222222]/75">
              By <span className="font-semibold text-[#101C2C]">{activeArticle.author}</span> ·
              LUXORA Research Desk
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <div className="aspect-[16/9] overflow-hidden bg-[#101C2C] mb-8">
            <SafeImage
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-full object-cover"
            />
          </div>

          <article className="bg-white border border-[#101C2C]/10 p-7 sm:p-10 space-y-5">
            <p className="font-display text-2xl text-[#101C2C] leading-relaxed">
              {activeArticle.excerpt}
            </p>
            <div className="border-t border-[#101C2C]/10 pt-5 space-y-4 text-base text-[#222222]/85 leading-relaxed">
              {activeArticle.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </article>

          <div className="mt-14">
            <h2 className="font-display text-2xl font-semibold text-[#101C2C] mb-5">
              More from LUXORA Research
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/insights/${item.slug}`}
                  className="bg-white border border-[#101C2C]/10 p-4 hover:border-[#C6A66B] transition-colors"
                >
                  <p className="text-[11px] text-[#A6864C] font-semibold mb-1">{item.category}</p>
                  <h3 className="font-display text-lg font-semibold text-[#101C2C] leading-snug">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 bg-[#F7F5F0] min-h-screen">
      <div className="bg-[#101C2C] text-white py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
            LUXORA Research &amp; Editorial
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-3">
            Real Estate Insights &amp; Advisory Briefings
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            In-depth guides on coastal estate appreciation, RERA due diligence, Grade-A office
            yields, and architectural residential living.
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#101C2C] text-white'
                  : 'bg-white border border-[#101C2C]/15 text-[#101C2C] hover:border-[#C6A66B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="group bg-white border border-[#101C2C]/12 grid grid-cols-1 sm:grid-cols-12"
            >
              <Link
                to={`/insights/${article.slug}`}
                className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#101C2C]/10"
              >
                <SafeImage
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#222222]/60 mb-2">
                    <span className="text-[#A6864C] font-semibold">{article.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{article.date}</span>
                  </div>
                  <Link to={`/insights/${article.slug}`}>
                    <h2 className="font-display text-2xl font-semibold text-[#101C2C] group-hover:text-[#A6864C] transition-colors mb-2">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="text-xs text-[#222222]/75 leading-relaxed mb-4">
                    {article.excerpt}
                  </p>
                </div>
                <Link
                  to={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#101C2C] hover:text-[#A6864C]"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

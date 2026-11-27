import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Calendar, Check, MapPin } from 'lucide-react';
import { PROJECTS } from '../data/mockData';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';

export const ProjectsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { openSiteVisitModal } = useApp();
  const [cityFilter, setCityFilter] = useState<string>('All');
  const highlightSlug = searchParams.get('highlight');

  const cities = useMemo(
    () => ['All', ...Array.from(new Set(PROJECTS.map((p) => p.city)))],
    []
  );

  const visibleProjects = useMemo(() => {
    if (cityFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.city === cityFilter);
  }, [cityFilter]);

  return (
    <div className="pt-20 bg-[#F7F5F0] min-h-screen">
      <div className="bg-[#101C2C] text-white py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
            Signature Developments · Sample Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-3">
            Marquee Residential &amp; Commercial Projects
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Landmark developments curated across Mumbai, Bengaluru, New Delhi, and the Western
            Ghats with verified institutional developer track records.
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* City Filter Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCityFilter(c)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                cityFilter === c
                  ? 'bg-[#101C2C] text-white'
                  : 'bg-white border border-[#101C2C]/15 text-[#101C2C] hover:border-[#C6A66B]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Projects List */}
        <div className="space-y-8">
          {visibleProjects.map((project) => {
            const isHighlighted = project.slug === highlightSlug;
            return (
              <article
                key={project.id}
                className={`grid grid-cols-1 lg:grid-cols-12 bg-white border transition-shadow ${
                  isHighlighted ? 'border-[#C6A66B] shadow-lg' : 'border-[#101C2C]/12'
                }`}
              >
                <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[380px] bg-[#101C2C]">
                  <SafeImage
                    src={project.image}
                    alt={project.name}
                    fallbackTitle={project.name}
                    className="w-full h-full object-cover lg:absolute lg:inset-0"
                  />
                  <span className="absolute top-4 left-4 bg-[#101C2C]/90 text-[#C6A66B] text-[11px] font-semibold uppercase tracking-[0.14em] px-3 py-1">
                    {project.status}
                  </span>
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#222222]/60 mb-2">
                      <span>
                        {project.city} · {project.totalAcres}
                      </span>
                      <span className="tabular-nums">{project.reraSampleId}</span>
                    </div>

                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C] mb-2">
                      {project.name}
                    </h2>

                    <p className="flex items-center gap-1.5 text-xs text-[#222222]/75 mb-4">
                      <MapPin className="w-3.5 h-3.5 text-[#C6A66B]" />
                      <span>{project.location}</span>
                    </p>

                    <p className="text-sm text-[#222222]/80 leading-relaxed mb-6">
                      {project.summary}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {project.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#222222]/80"
                        >
                          <Check className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 border-t border-[#101C2C]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="tabular-nums">
                      <p className="text-[11px] uppercase tracking-wider text-[#222222]/60">
                        {project.configuration}
                      </p>
                      <p className="text-xl font-semibold text-[#101C2C] mt-0.5">
                        {project.startingPrice}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openSiteVisitModal(null)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Book Private Tour</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};

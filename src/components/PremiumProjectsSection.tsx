import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { PROJECTS } from '../data/mockData';
import { SafeImage } from './SafeImage';
import { useApp } from '../context/AppContext';

export const PremiumProjectsSection: React.FC = () => {
  const { openSiteVisitModal } = useApp();
  const featuredProject = PROJECTS[0];
  const secondaryProjects = PROJECTS.slice(1, 5);

  return (
    <section className="py-20 lg:py-24 bg-white border-t border-[#101C2C]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
              Signature Developments
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-tight [text-wrap:balance]">
              Marquee Projects Across India
            </h2>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#101C2C] hover:text-[#A6864C] transition-colors whitespace-nowrap"
          >
            <span>Explore All Developments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Editorial Lead Project */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#101C2C]/12 bg-[#F7F5F0] mb-8 items-stretch">
          <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[420px] overflow-hidden bg-[#101C2C]">
            <SafeImage
              src={featuredProject.image}
              alt={featuredProject.name}
              fallbackTitle={featuredProject.name}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <span className="absolute top-4 left-4 bg-[#101C2C] text-[#C6A66B] text-[11px] font-semibold uppercase tracking-[0.14em] px-3 py-1">
              {featuredProject.status}
            </span>
          </div>

          <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#222222]/65 mb-2">
                <span>{featuredProject.city}</span>
                <span aria-hidden="true">·</span>
                <span>{featuredProject.totalAcres}</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C] mb-3">
                {featuredProject.name}
              </h3>

              <p className="flex items-center gap-1.5 text-xs text-[#222222]/75 mb-5">
                <MapPin className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>{featuredProject.location}</span>
              </p>

              <p className="text-sm text-[#222222]/80 leading-relaxed mb-6">
                {featuredProject.summary}
              </p>

              <div className="space-y-2 py-4 border-y border-[#101C2C]/10 text-xs mb-6">
                <div className="flex justify-between gap-4">
                  <span className="text-[#222222]/60">Configuration</span>
                  <span className="font-medium text-[#101C2C] text-right">
                    {featuredProject.configuration}
                  </span>
                </div>
                <div className="flex justify-between gap-4 tabular-nums">
                  <span className="text-[#222222]/60">Starting From</span>
                  <span className="font-semibold text-[#A6864C]">
                    {featuredProject.startingPrice}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/projects?highlight=${featuredProject.slug}`}
                className="px-6 py-3 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Explore Project
              </Link>
              <button
                type="button"
                onClick={() => openSiteVisitModal(null)}
                className="px-5 py-3 border border-[#101C2C]/25 text-[#101C2C] hover:border-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                Request Dossier
              </button>
            </div>
          </div>
        </div>

        {/* 4 Secondary Editorial Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              className="group grid grid-cols-1 sm:grid-cols-12 border border-[#101C2C]/12 bg-white hover:shadow-md transition-shadow"
            >
              <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#101C2C]">
                <SafeImage
                  src={project.image}
                  alt={project.name}
                  fallbackTitle={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 bg-[#101C2C]/90 text-[#C6A66B] text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1">
                  {project.status}
                </span>
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-[#222222]/60 mb-1.5">
                    <span>{project.city}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.possession}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#101C2C] mb-1">
                    {project.name}
                  </h3>
                  <p className="text-xs text-[#222222]/70 mb-3">{project.location}</p>
                  <p className="text-xs text-[#222222]/75 leading-relaxed mb-4 line-clamp-2">
                    {project.configuration}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#101C2C]/10">
                  <span className="text-sm font-semibold text-[#101C2C] tabular-nums">
                    {project.startingPrice}
                  </span>
                  <Link
                    to={`/projects?highlight=${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#A6864C] hover:text-[#101C2C] transition-colors"
                  >
                    <span>Explore Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

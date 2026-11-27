import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { AGENTS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { SafeImage } from './SafeImage';

export const ExpertsSection: React.FC = () => {
  const { setAdvisorModalAgent } = useApp();

  return (
    <section className="py-20 lg:py-24 bg-white border-b border-[#101C2C]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
              Private Client Desk
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-tight [text-wrap:balance]">
              Meet Our Real Estate Experts
            </h2>
          </div>
          <p className="text-sm text-[#222222]/70 max-w-md leading-relaxed">
            Senior advisory partners dedicated to residential acquisitions, coastal estates, and
            institutional commercial investments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {AGENTS.map((agent) => (
            <article
              key={agent.id}
              className="group border border-[#101C2C]/12 bg-[#F7F5F0] flex flex-col"
            >
              <div className="aspect-square overflow-hidden bg-[#101C2C]/10">
                <SafeImage
                  src={agent.image}
                  alt={agent.name}
                  fallbackTitle={agent.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A6864C] font-medium mb-1.5">
                    <span>{agent.experience}</span>
                    <span aria-hidden="true">·</span>
                    <span>{agent.city}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#101C2C] mb-1">
                    {agent.name}
                  </h3>
                  <p className="text-xs font-medium text-[#222222]/75 mb-3">
                    {agent.designation}
                  </p>
                  <p className="text-xs text-[#222222]/70 leading-relaxed mb-5">
                    {agent.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#101C2C]/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#222222]/60 flex items-center gap-1.5 tabular-nums truncate">
                    <Phone className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />
                    <span className="truncate">{agent.phoneDemo}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setAdvisorModalAgent(agent)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Contact</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

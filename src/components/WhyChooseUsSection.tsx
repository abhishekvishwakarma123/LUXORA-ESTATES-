import React from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  Headphones,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/mockData';

const PILLAR_ICONS = [
  ShieldCheck,
  Award,
  Scale,
  Compass,
  CheckCircle2,
  Headphones,
];

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F7F5F0]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
            The LUXORA Standard
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-tight [text-wrap:balance]">
            Why Discerning Clients Choose LUXORA ESTATES
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={item.number}
                className="bg-white border border-[#101C2C]/10 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-display text-2xl font-semibold text-[#C6A66B] tabular-nums">
                      {item.number}.
                    </span>
                    <div className="w-10 h-10 bg-[#F7F5F0] flex items-center justify-center text-[#101C2C]">
                      <Icon className="w-5 h-5 stroke-[1.6]" />
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#101C2C] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#222222]/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

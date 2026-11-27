import React from 'react';
import { AboutCompanySection } from '../components/AboutCompanySection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { ExpertsSection } from '../components/ExpertsSection';
import { TestimonialsSlider } from '../components/TestimonialsSlider';

export const AboutPage: React.FC = () => {
  return (
    <div className="pt-20 bg-[#F7F5F0] min-h-screen">
      <div className="bg-[#101C2C] text-white py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
            Our Practice &amp; Heritage
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-3">
            Advisory Built on Discretion &amp; Rigor
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Representing private families, institutional investors, and global citizens across
            India’s finest residential and commercial real estate.
          </p>
        </div>
      </div>

      <AboutCompanySection />
      <WhyChooseUsSection />
      <ExpertsSection />
      <TestimonialsSlider />
    </div>
  );
};

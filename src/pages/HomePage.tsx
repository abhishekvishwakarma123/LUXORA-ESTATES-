import React from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { PropertySearchBar } from '../components/PropertySearchBar';
import { FeaturedPropertiesSlider } from '../components/FeaturedPropertiesSlider';
import { PropertyCategories } from '../components/PropertyCategories';
import { AboutCompanySection } from '../components/AboutCompanySection';
import { PremiumProjectsSection } from '../components/PremiumProjectsSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { ExpertsSection } from '../components/ExpertsSection';
import { InsightsSection } from '../components/InsightsSection';
import { ContactEnquirySection } from '../components/ContactEnquirySection';

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSlider />
      <PropertySearchBar variant="floating" />
      <FeaturedPropertiesSlider />
      <PropertyCategories />
      <AboutCompanySection />
      <PremiumProjectsSection />
      <WhyChooseUsSection />
      <TestimonialsSlider />
      <ExpertsSection />
      <InsightsSection />
      <ContactEnquirySection />
    </div>
  );
};

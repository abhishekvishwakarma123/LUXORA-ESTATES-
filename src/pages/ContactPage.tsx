import React from 'react';
import { ContactEnquirySection } from '../components/ContactEnquirySection';

const REGIONAL_OFFICES = [
  {
    city: 'Mumbai (Flagship · Abhishek Vishwakarma)',
    address: 'Level 18, One Crest Tower, G-Block BKC, Mumbai 400051 (Demo)',
    phone: '+91 99773 37274',
    email: 'abhishek.vishwakarma@luxoraestates.demo',
  },
  {
    city: 'New Delhi',
    address: 'Suite 402, Meridian House, Tolstoy Marg, Connaught Place, New Delhi 110001 (Demo)',
    phone: '+91 11 4000 7722 (Demo)',
    email: 'delhi@luxoraestates.demo',
  },
  {
    city: 'Bengaluru',
    address: 'Level 9, UB Crest Avenue, Vittal Mallya Road, Bengaluru 560001 (Demo)',
    phone: '+91 80 4000 6611 (Demo)',
    email: 'bengaluru@luxoraestates.demo',
  },
];

export const ContactPage: React.FC = () => {
  return (
    <div className="pt-20 bg-[#F7F5F0] min-h-screen">
      <div className="bg-[#101C2C] text-white py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
            Private Client Desks
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-3">
            Contact LUXORA ESTATES
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Reach our regional advisory galleries in Mumbai, New Delhi, and Bengaluru for
            acquisitions, leasing, or institutional property valuations.
          </p>
        </div>
      </div>

      {/* Regional Offices Strip */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REGIONAL_OFFICES.map((office) => (
            <div
              key={office.city}
              className="bg-white border border-[#101C2C]/12 p-6 space-y-2"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A6864C]">
                {office.city}
              </p>
              <p className="text-sm text-[#101C2C] font-medium leading-relaxed">
                {office.address}
              </p>
              <p className="text-xs text-[#222222]/70 tabular-nums">{office.phone}</p>
              <p className="text-xs text-[#222222]/70">{office.email}</p>
            </div>
          ))}
        </div>
      </div>

      <ContactEnquirySection />
    </div>
  );
};

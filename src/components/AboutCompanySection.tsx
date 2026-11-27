import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/mockData';
import { SafeImage } from './SafeImage';

export const AboutCompanySection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#F7F5F0]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Architectural Gallery Image */}
          <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[540px] bg-[#101C2C]">
            <SafeImage
              src={IMAGES.aboutGallery}
              alt="LUXORA ESTATES private client advisory gallery"
              fallbackTitle="LUXORA Advisory"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#101C2C]/85 via-[#101C2C]/35 to-transparent p-6 sm:p-8 text-white">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] mb-1">
                Mumbai · New Delhi · Bengaluru
              </p>
              <p className="font-display text-xl sm:text-2xl font-medium">
                Private Client Galleries &amp; Investment Desks
              </p>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
                About LUXORA ESTATES
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-[1.1] [text-wrap:balance] mb-6">
                Building Trust. Creating Landmarks.
              </h2>

              <p className="text-base text-[#222222]/80 leading-relaxed mb-5">
                LUXORA ESTATES is an independent luxury real estate advisory and private wealth
                property consultancy. We partner with discerning homeowners, institutional investors,
                NRI families, and leading developers across India’s premier residential and
                commercial corridors.
              </p>
              <p className="text-sm text-[#222222]/75 leading-relaxed mb-8">
                Every mandate is guided by deep micro-market intelligence, transparent legal due
                diligence, and seasoned partners who treat each acquisition as a generational asset.
              </p>

              {/* Advisory Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-[#101C2C]/12 mb-8">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#101C2C] mb-1.5">
                    Property Advisory
                  </h3>
                  <p className="text-xs text-[#222222]/70 leading-relaxed">
                    Bespoke residential search, off-market access, RERA verification, and seamless
                    closing representation.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#101C2C] mb-1.5">
                    Investment Consulting
                  </h3>
                  <p className="text-xs text-[#222222]/70 leading-relaxed">
                    Yield modeling, Grade-A commercial acquisitions, and long-term capital growth
                    portfolios.
                  </p>
                </div>
              </div>
            </div>

            {/* Proof Metrics + CTA */}
            <div>
              <div className="grid grid-cols-3 gap-4 mb-8 tabular-nums">
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C]">
                    ₹14,800 Cr+
                  </p>
                  <p className="text-xs text-[#222222]/65 mt-1">Sample Advisory Volume</p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C]">
                    18+ Years
                  </p>
                  <p className="text-xs text-[#222222]/65 mt-1">Leadership Tenure</p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C]">
                    94%
                  </p>
                  <p className="text-xs text-[#222222]/65 mt-1">Client Repeat Rate</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#101C2C]/25 text-[#101C2C] hover:border-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Meet Our Partners</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

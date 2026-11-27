import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { PROPERTIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { PropertyCard } from '../components/PropertyCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, openSiteVisitModal } = useApp();
  const savedProperties = PROPERTIES.filter((p) => wishlist.includes(p.id));

  return (
    <div className="pt-20 bg-[#F7F5F0] min-h-screen">
      <div className="bg-[#101C2C] text-white py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
              Personal Shortlist
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
              Saved Collection ({savedProperties.length})
            </h1>
          </div>

          {savedProperties.length > 0 && (
            <button
              type="button"
              onClick={() => openSiteVisitModal(savedProperties[0])}
              className="px-6 py-3 bg-[#C6A66B] text-[#101C2C] text-xs font-semibold uppercase tracking-wider hover:bg-[#d5b77f] transition-colors whitespace-nowrap"
            >
              Arrange Combined Tour
            </button>
          )}
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {savedProperties.length === 0 ? (
          <div className="bg-white border border-[#101C2C]/12 py-16 px-6 text-center max-w-xl mx-auto">
            <Heart className="w-10 h-10 text-[#C6A66B] mx-auto mb-4 stroke-[1.5]" />
            <h2 className="font-display text-3xl font-semibold text-[#101C2C] mb-2">
              Your Saved Collection is Empty
            </h2>
            <p className="text-sm text-[#222222]/70 mb-7">
              Select the heart icon on any residence or commercial listing to bookmark it for
              comparison and private viewing.
            </p>
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-7 py-3 bg-[#101C2C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#C6A66B] hover:text-[#101C2C] transition-colors"
            >
              <span>Explore Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {savedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

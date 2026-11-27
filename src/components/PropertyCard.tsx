import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { Property } from '../types/realEstate';
import { useApp } from '../context/AppContext';
import { SafeImage } from './SafeImage';

interface PropertyCardProps {
  property: Property;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const { isWishlisted, toggleWishlist } = useApp();
  const saved = isWishlisted(property.id);

  return (
    <article className="group bg-white border border-[#101C2C]/10 flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      {/* Image Frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#101C2C]/5">
        <Link to={`/properties/${property.slug}`} className="block w-full h-full">
          <SafeImage
            src={property.images[0]}
            alt={property.title}
            fallbackTitle={property.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Measured Gradient Scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101C2C]/45 via-transparent to-[#101C2C]/20" />

        {/* Single Editorial Flag */}
        <span className="absolute top-3 left-3 bg-[#101C2C]/90 text-[#C6A66B] text-[11px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1">
          {property.badge}
        </span>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(property.id, property.title)}
          aria-label={saved ? `Remove ${property.title} from wishlist` : `Save ${property.title} to wishlist`}
          aria-pressed={saved}
          className="absolute top-2.5 right-2.5 w-10 h-10 bg-white/95 hover:bg-white text-[#101C2C] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#C6A66B]"
        >
          <Heart
            className={`w-[18px] h-[18px] transition-colors ${
              saved ? 'fill-[#C6A66B] text-[#C6A66B]' : 'text-[#101C2C]'
            }`}
          />
        </button>

        {/* Bottom Price Strip */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-white pointer-events-none">
          <span className="text-lg sm:text-xl font-semibold tracking-tight tabular-nums">
            {property.priceFormatted}
          </span>
          <span className="text-[11px] uppercase tracking-wider text-white/85">
            {property.intent === 'buy' ? 'For Sale' : 'For Lease'}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-2 text-[12px] text-[#222222]/60 mb-1.5">
          <span>{property.category}</span>
          <span aria-hidden="true">·</span>
          <span>Sample Listing</span>
        </div>

        <Link to={`/properties/${property.slug}`} className="block mb-1.5">
          <h3 className="font-display text-2xl font-semibold text-[#101C2C] group-hover:text-[#A6864C] transition-colors leading-snug line-clamp-1">
            {property.title}
          </h3>
        </Link>

        <p className="flex items-center gap-1.5 text-xs text-[#222222]/70 mb-4">
          <MapPin className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />
          <span className="truncate">{property.location}</span>
        </p>

        {/* Specifications Row */}
        <div className="grid grid-cols-3 gap-2 py-3 border-y border-[#101C2C]/10 text-xs text-[#222222]/80 tabular-nums mb-4">
          <div className="flex items-center gap-1.5">
            <BedDouble className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />
            <span>{property.bedrooms > 0 ? `${property.bedrooms} Beds` : 'Floorplate'}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Bath className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />
            <span>{property.bathrooms > 0 ? `${property.bathrooms} Baths` : 'Serviced'}</span>
          </div>
          <div className="flex items-center gap-1.5 justify-end">
            <Maximize2 className="w-3.5 h-3.5 text-[#C6A66B] shrink-0" />
            <span>{property.areaSqFt.toLocaleString('en-IN')} sq. ft.</span>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-1">
          <span className="text-[11px] text-[#222222]/55 tabular-nums">
            {property.pricePerSqFt || `Built ${property.yearBuilt}`}
          </span>
          <Link
            to={`/properties/${property.slug}`}
            className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#101C2C] hover:text-[#A6864C] transition-colors whitespace-nowrap"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};

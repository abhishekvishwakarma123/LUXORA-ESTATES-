import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PROPERTIES } from '../data/mockData';
import { ListingIntent, PropertyCategory, PropertyFilterState } from '../types/realEstate';
import { PropertySearchBar } from '../components/PropertySearchBar';
import { PropertyCard } from '../components/PropertyCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'area-desc';

export const PropertiesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFiltering, setIsFiltering] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filters: PropertyFilterState = useMemo(() => {
    const intentParam = searchParams.get('intent');
    const intent: ListingIntent | 'all' =
      intentParam === 'buy' || intentParam === 'rent' ? intentParam : 'all';

    return {
      intent,
      city: searchParams.get('city') || 'all',
      category: (searchParams.get('category') as PropertyCategory | 'all') || 'all',
      minBudgetLakhs: Number(searchParams.get('min')) || 0,
      maxBudgetLakhs: Number(searchParams.get('max')) || 99999,
      minBedrooms: Number(searchParams.get('beds')) || 0,
      keyword: searchParams.get('keyword') || '',
    };
  }, [searchParams]);

  const [keywordInput, setKeywordInput] = useState(filters.keyword);

  useEffect(() => {
    setKeywordInput(filters.keyword);
  }, [filters.keyword]);

  const applyFilters = (next: PropertyFilterState) => {
    setIsFiltering(true);
    const params = new URLSearchParams();
    if (next.intent !== 'all') params.set('intent', next.intent);
    if (next.city !== 'all') params.set('city', next.city);
    if (next.category !== 'all') params.set('category', next.category);
    if (next.minBudgetLakhs > 0) params.set('min', String(next.minBudgetLakhs));
    if (next.maxBudgetLakhs < 99999) params.set('max', String(next.maxBudgetLakhs));
    if (next.minBedrooms > 0) params.set('beds', String(next.minBedrooms));
    if (next.keyword.trim()) params.set('keyword', next.keyword.trim());

    setSearchParams(params);
    setTimeout(() => setIsFiltering(false), 220);
  };

  const resetAllFilters = () => {
    setIsFiltering(true);
    setKeywordInput('');
    setSearchParams(new URLSearchParams());
    setTimeout(() => setIsFiltering(false), 220);
  };

  const filteredProperties = useMemo(() => {
    const list = PROPERTIES.filter((p) => {
      if (filters.intent !== 'all' && p.intent !== filters.intent) return false;
      if (filters.city !== 'all' && p.city !== filters.city) return false;
      if (filters.category !== 'all' && p.category !== filters.category) return false;
      if (p.priceINR < filters.minBudgetLakhs) return false;
      if (p.priceINR > filters.maxBudgetLakhs) return false;
      if (filters.minBedrooms > 0 && p.bedrooms < filters.minBedrooms) return false;
      if (filters.keyword.trim()) {
        const q = filters.keyword.toLowerCase();
        const matches =
          p.title.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceINR - b.priceINR;
      if (sortBy === 'price-desc') return b.priceINR - a.priceINR;
      if (sortBy === 'area-desc') return b.areaSqFt - a.areaSqFt;
      return 0;
    });
  }, [filters, sortBy]);

  const pageTitle =
    filters.intent === 'rent'
      ? 'Luxury Residences & Offices for Lease'
      : filters.category !== 'all'
        ? filters.category
        : 'Curated Real Estate Portfolio';

  return (
    <div className="pt-20 bg-[#F7F5F0] min-h-screen">
      {/* Page Banner */}
      <div className="bg-[#101C2C] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
            LUXORA Portfolio Directory · Sample Listings
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white mb-3 [text-wrap:balance]">
            {pageTitle}
          </h1>
          <p className="text-sm sm:text-base text-white/75 max-w-2xl">
            Browse verified sample residences, coastal villas, independent bungalows, plots, and
            Grade-A commercial assets across India’s leading metropolitan corridors.
          </p>
        </div>
      </div>

      {/* Filter Console */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
        <PropertySearchBar
          variant="embedded"
          initialFilters={filters}
          onSearchSubmit={applyFilters}
          onReset={resetAllFilters}
        />
      </div>

      {/* Results Toolbar */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#101C2C]/10">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-4 h-4 text-[#C6A66B]" />
            <p className="text-sm text-[#101C2C] font-medium tabular-nums">
              Showing <span className="font-semibold">{filteredProperties.length}</span> sample{' '}
              {filteredProperties.length === 1 ? 'listing' : 'listings'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Keyword Search */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                applyFilters({ ...filters, keyword: keywordInput });
              }}
              className="flex items-center bg-white border border-[#101C2C]/15 h-10 px-3"
            >
              <Search className="w-4 h-4 text-[#222222]/50 mr-2" />
              <input
                type="text"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                placeholder="Filter by keyword..."
                className="text-xs text-[#101C2C] bg-transparent focus:outline-none w-44"
              />
            </form>

            {/* Sort Selector */}
            <select
              aria-label="Sort properties"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 px-3 bg-white border border-[#101C2C]/15 text-xs text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
            >
              <option value="featured">Sort: Featured Selection</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="area-desc">Area: Largest First</option>
            </select>
          </div>
        </div>

        {/* Loading State Shimmer */}
        {isFiltering ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white border border-[#101C2C]/10 h-[440px] animate-pulse p-5 flex flex-col justify-between"
              >
                <div className="aspect-[4/3] bg-[#101C2C]/10" />
                <div className="space-y-3">
                  <div className="h-4 bg-[#101C2C]/10 w-1/3" />
                  <div className="h-6 bg-[#101C2C]/10 w-3/4" />
                  <div className="h-4 bg-[#101C2C]/10 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredProperties.length === 0 ? (
          /* Empty State */
          <div className="bg-white border border-[#101C2C]/12 py-16 px-6 text-center max-w-2xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C6A66B] mb-2">
              No Exact Matches
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#101C2C] mb-3">
              No Properties Match Your Current Criteria
            </h2>
            <p className="text-sm text-[#222222]/70 mb-7 leading-relaxed">
              Try broadening your budget range, clearing the bedroom threshold, or viewing all
              sample cities across our portfolio.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="px-7 py-3 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

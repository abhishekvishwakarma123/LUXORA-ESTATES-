import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RotateCcw, Search } from 'lucide-react';
import { CITIES, CATEGORY_CARDS } from '../data/mockData';
import { ListingIntent, PropertyCategory, PropertyFilterState } from '../types/realEstate';

interface PropertySearchBarProps {
  variant?: 'floating' | 'embedded';
  initialFilters?: Partial<PropertyFilterState>;
  onSearchSubmit?: (filters: PropertyFilterState) => void;
  onReset?: () => void;
}

const BUY_BUDGET_OPTIONS = [
  { label: 'No Min', value: 0 },
  { label: '₹5 Cr', value: 500 },
  { label: '₹15 Cr', value: 1500 },
  { label: '₹25 Cr', value: 2500 },
  { label: '₹40 Cr', value: 4000 },
  { label: '₹60 Cr+', value: 6000 },
];

const BUY_MAX_OPTIONS = [
  { label: 'No Max', value: 99999 },
  { label: '₹10 Cr', value: 1000 },
  { label: '₹25 Cr', value: 2500 },
  { label: '₹45 Cr', value: 4500 },
  { label: '₹60 Cr', value: 6000 },
  { label: '₹100 Cr', value: 10000 },
];

const RENT_BUDGET_OPTIONS = [
  { label: 'No Min', value: 0 },
  { label: '₹3 L / mo', value: 3 },
  { label: '₹6 L / mo', value: 6 },
  { label: '₹10 L / mo', value: 10 },
];

const RENT_MAX_OPTIONS = [
  { label: 'No Max', value: 99999 },
  { label: '₹5 L / mo', value: 5 },
  { label: '₹10 L / mo', value: 10 },
  { label: '₹15 L / mo', value: 15 },
];

export const PropertySearchBar: React.FC<PropertySearchBarProps> = ({
  variant = 'floating',
  initialFilters,
  onSearchSubmit,
  onReset,
}) => {
  const navigate = useNavigate();

  const [intent, setIntent] = useState<ListingIntent | 'all'>(
    initialFilters?.intent ?? 'buy'
  );
  const [city, setCity] = useState<string>(initialFilters?.city ?? 'all');
  const [category, setCategory] = useState<PropertyCategory | 'all'>(
    initialFilters?.category ?? 'all'
  );
  const [minBudgetLakhs, setMinBudgetLakhs] = useState<number>(
    initialFilters?.minBudgetLakhs ?? 0
  );
  const [maxBudgetLakhs, setMaxBudgetLakhs] = useState<number>(
    initialFilters?.maxBudgetLakhs ?? 99999
  );
  const [minBedrooms, setMinBedrooms] = useState<number>(
    initialFilters?.minBedrooms ?? 0
  );

  useEffect(() => {
    if (initialFilters) {
      if (initialFilters.intent !== undefined) setIntent(initialFilters.intent);
      if (initialFilters.city !== undefined) setCity(initialFilters.city);
      if (initialFilters.category !== undefined) setCategory(initialFilters.category);
      if (initialFilters.minBudgetLakhs !== undefined)
        setMinBudgetLakhs(initialFilters.minBudgetLakhs);
      if (initialFilters.maxBudgetLakhs !== undefined)
        setMaxBudgetLakhs(initialFilters.maxBudgetLakhs);
      if (initialFilters.minBedrooms !== undefined)
        setMinBedrooms(initialFilters.minBedrooms);
    }
  }, [initialFilters]);

  const handleIntentChange = (nextIntent: ListingIntent | 'all') => {
    setIntent(nextIntent);
    setMinBudgetLakhs(0);
    setMaxBudgetLakhs(99999);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: PropertyFilterState = {
      intent,
      city,
      category,
      minBudgetLakhs,
      maxBudgetLakhs,
      minBedrooms,
      keyword: initialFilters?.keyword ?? '',
    };

    if (onSearchSubmit) {
      onSearchSubmit(payload);
      return;
    }

    const params = new URLSearchParams();
    if (intent !== 'all') params.set('intent', intent);
    if (city !== 'all') params.set('city', city);
    if (category !== 'all') params.set('category', category);
    if (minBudgetLakhs > 0) params.set('min', String(minBudgetLakhs));
    if (maxBudgetLakhs < 99999) params.set('max', String(maxBudgetLakhs));
    if (minBedrooms > 0) params.set('beds', String(minBedrooms));

    navigate(`/properties?${params.toString()}`);
  };

  const handleClear = () => {
    setIntent('all');
    setCity('all');
    setCategory('all');
    setMinBudgetLakhs(0);
    setMaxBudgetLakhs(99999);
    setMinBedrooms(0);
    if (onReset) onReset();
  };

  const minOptions = intent === 'rent' ? RENT_BUDGET_OPTIONS : BUY_BUDGET_OPTIONS;
  const maxOptions = intent === 'rent' ? RENT_MAX_OPTIONS : BUY_MAX_OPTIONS;

  return (
    <div
      className={
        variant === 'floating'
          ? 'max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 -mt-14 lg:-mt-16 relative z-20'
          : 'w-full'
      }
    >
      <form
        onSubmit={handleSubmit}
        aria-label="Property search filters"
        className="bg-white border border-[#101C2C]/12 shadow-[0_24px_60px_rgba(16,28,44,0.12)] p-5 sm:p-6 lg:p-7"
      >
        {/* Top Row: Segmented Buy / Rent / All Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-[#101C2C]/10">
          <div className="inline-flex bg-[#F7F5F0] p-1 border border-[#101C2C]/10">
            {[
              { id: 'buy' as const, label: 'Buy' },
              { id: 'rent' as const, label: 'Rent / Lease' },
              ...(variant === 'embedded'
                ? [{ id: 'all' as const, label: 'All Listings' }]
                : []),
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleIntentChange(tab.id)}
                className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                  intent === tab.id
                    ? 'bg-[#101C2C] text-white'
                    : 'text-[#222222]/75 hover:text-[#101C2C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-[#222222]/60 hidden sm:inline">
              Curated sample residences &amp; commercial investments across India
            </span>
            {variant === 'embedded' && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#101C2C]/75 hover:text-[#A6864C] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 items-end">
          {/* Location */}
          <div>
            <label
              htmlFor="search-city"
              className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#222222]/65 mb-2"
            >
              Location
            </label>
            <select
              id="search-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full h-11 px-3 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
            >
              <option value="all">All Prime Cities</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Property Type */}
          <div>
            <label
              htmlFor="search-type"
              className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#222222]/65 mb-2"
            >
              Property Type
            </label>
            <select
              id="search-type"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as PropertyCategory | 'all')
              }
              className="w-full h-11 px-3 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
            >
              <option value="all">All Categories</option>
              {CATEGORY_CARDS.map((cat) => (
                <option key={cat.title} value={cat.title}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>

          {/* Minimum Budget */}
          <div>
            <label
              htmlFor="search-min-budget"
              className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#222222]/65 mb-2"
            >
              Minimum Budget
            </label>
            <select
              id="search-min-budget"
              value={minBudgetLakhs}
              onChange={(e) => setMinBudgetLakhs(Number(e.target.value))}
              className="w-full h-11 px-3 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm text-[#101C2C] tabular-nums focus:outline-none focus:border-[#C6A66B]"
            >
              {minOptions.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Maximum Budget */}
          <div>
            <label
              htmlFor="search-max-budget"
              className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#222222]/65 mb-2"
            >
              Maximum Budget
            </label>
            <select
              id="search-max-budget"
              value={maxBudgetLakhs}
              onChange={(e) => setMaxBudgetLakhs(Number(e.target.value))}
              className="w-full h-11 px-3 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm text-[#101C2C] tabular-nums focus:outline-none focus:border-[#C6A66B]"
            >
              {maxOptions.map((opt) => (
                <option key={opt.label} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Bedrooms */}
          <div>
            <label
              htmlFor="search-bedrooms"
              className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#222222]/65 mb-2"
            >
              Bedrooms
            </label>
            <select
              id="search-bedrooms"
              value={minBedrooms}
              onChange={(e) => setMinBedrooms(Number(e.target.value))}
              className="w-full h-11 px-3 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm text-[#101C2C] tabular-nums focus:outline-none focus:border-[#C6A66B]"
            >
              <option value={0}>Any Configuration</option>
              <option value={3}>3+ Bedrooms</option>
              <option value={4}>4+ Bedrooms</option>
              <option value={5}>5+ Bedrooms</option>
              <option value={6}>6+ Bedrooms</option>
            </select>
          </div>

          {/* Submit CTA */}
          <div>
            <button
              type="submit"
              className="w-full h-11 px-5 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Search className="w-4 h-4" />
              <span>Search Properties</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

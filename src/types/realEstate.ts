export type ListingIntent = 'buy' | 'rent';

export type PropertyCategory =
  | 'Luxury Apartments'
  | 'Premium Villas'
  | 'Independent Houses'
  | 'Residential Plots'
  | 'Commercial Spaces'
  | 'Office Properties';

export interface FloorPlanSpec {
  id: string;
  label: string;
  areaSqFt: number;
  dimensions: string;
  rooms: { name: string; size: string }[];
}

export interface NearbyFacility {
  name: string;
  category: string;
  distance: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  city: string;
  microMarket: string;
  intent: ListingIntent;
  category: PropertyCategory;
  badge: 'Featured' | 'Exclusive';
  priceINR: number; // in Lakhs for uniform filtering (e.g., 1850 = ₹18.50 Cr, or 4.5 = ₹4.50 L/mo)
  priceFormatted: string;
  pricePerSqFt?: string;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  yearBuilt: number;
  reraId: string;
  isSampleListing: boolean;
  images: string[];
  summary: string;
  description: string;
  highlights: string[];
  amenities: string[];
  floorPlans: FloorPlanSpec[];
  nearbyFacilities: NearbyFacility[];
  coordinates: { latLabel: string; lngLabel: string; pinX: number; pinY: number };
  agentId: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  city: string;
  location: string;
  startingPrice: string;
  status: 'Ready to Move' | 'Under Construction' | 'New Launch' | 'Nearing Possession';
  configuration: string;
  totalAcres: string;
  possession: string;
  reraSampleId: string;
  image: string;
  summary: string;
  highlights: string[];
}

export interface Agent {
  id: string;
  name: string;
  designation: string;
  experience: string;
  specialty: string;
  city: string;
  phoneDemo: string;
  email: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  city: string;
  rating: number;
  quote: string;
  propertyAcquired: string;
  image: string;
}

export interface InsightArticle {
  id: string;
  slug: string;
  category: 'Investment Guide' | 'Home Buying Tips' | 'Market Insights' | 'Luxury Living';
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  image: string;
}

export interface PropertyFilterState {
  intent: ListingIntent | 'all';
  city: string;
  category: PropertyCategory | 'all';
  minBudgetLakhs: number;
  maxBudgetLakhs: number;
  minBedrooms: number;
  keyword: string;
}

export interface UserAccount {
  name: string;
  email: string;
  phone: string;
}

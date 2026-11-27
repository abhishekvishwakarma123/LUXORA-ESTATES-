import React, { useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { AGENTS, PROPERTIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { SafeImage } from '../components/SafeImage';
import { InteractiveLocationMap } from '../components/InteractiveLocationMap';
import { PropertyCard } from '../components/PropertyCard';

export const PropertyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { isWishlisted, toggleWishlist, openSiteVisitModal, showToast } = useApp();

  const property = useMemo(
    () => PROPERTIES.find((p) => p.slug === slug) || PROPERTIES[0],
    [slug]
  );
  const agent = useMemo(
    () => AGENTS.find((a) => a.id === property.agentId) || AGENTS[0],
    [property.agentId]
  );
  const similarProperties = useMemo(
    () =>
      PROPERTIES.filter((p) => p.id !== property.id).slice(0, 6),
    [property.id]
  );

  const gallerySwiperRef = useRef<SwiperType | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activePlanIndex, setActivePlanIndex] = useState(0);

  // Agent contact form state
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerMessage, setBuyerMessage] = useState(
    `I would like additional details and a private dossier for ${property.title}.`
  );
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  const saved = isWishlisted(property.id);
  const activePlan = property.floorPlans[activePlanIndex] || property.floorPlans[0];

  const handleAgentEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (buyerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(buyerPhone.trim())) {
      setFormError('Please enter a valid contact number.');
      return;
    }

    setFormSuccess(true);
    showToast(`Private dossier request sent to ${agent.name}`);
  };

  return (
    <div className="pt-20 bg-[#F7F5F0] min-h-screen">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-[#101C2C]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 text-[#222222]/65">
            <Link to="/" className="hover:text-[#101C2C]">
              Home
            </Link>
            <span>/</span>
            <Link to="/properties" className="hover:text-[#101C2C]">
              Properties
            </Link>
            <span>/</span>
            <span className="text-[#101C2C] font-medium truncate max-w-[260px]">
              {property.title}
            </span>
          </div>

          <span className="text-[11px] uppercase tracking-wider text-[#A6864C] font-semibold">
            Sample Listing · {property.reraId}
          </span>
        </div>
      </div>

      {/* Main Property Header + Gallery */}
      <section className="bg-white border-b border-[#101C2C]/10 pb-12 pt-8">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#222222]/65 mb-2">
                <span className="text-[#A6864C] font-semibold uppercase tracking-wider">
                  {property.badge}
                </span>
                <span aria-hidden="true">·</span>
                <span>{property.category}</span>
                <span aria-hidden="true">·</span>
                <span>{property.intent === 'buy' ? 'For Sale' : 'For Lease'}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#101C2C] leading-tight mb-2">
                {property.title}
              </h1>

              <p className="flex items-center gap-2 text-sm text-[#222222]/75">
                <MapPin className="w-4 h-4 text-[#C6A66B]" />
                <span>{property.location}</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="lg:text-right">
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C] tabular-nums">
                  {property.priceFormatted}
                </p>
                {property.pricePerSqFt && (
                  <p className="text-xs text-[#222222]/60 tabular-nums">
                    {property.pricePerSqFt}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(property.id, property.title)}
                className={`h-11 px-4 border flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  saved
                    ? 'border-[#C6A66B] bg-[#C6A66B]/15 text-[#101C2C]'
                    : 'border-[#101C2C]/20 text-[#101C2C] hover:border-[#101C2C]'
                }`}
              >
                <Heart
                  className={`w-4 h-4 ${saved ? 'fill-[#C6A66B] text-[#C6A66B]' : ''}`}
                />
                <span>{saved ? 'Saved' : 'Save'}</span>
              </button>
            </div>
          </div>

          {/* Large Gallery Slider */}
          <div className="relative bg-[#101C2C]">
            <Swiper
              modules={[Navigation, Pagination]}
              slidesPerView={1}
              loop={property.images.length > 1}
              onSwiper={(s) => {
                gallerySwiperRef.current = s;
              }}
              onSlideChange={(s) => setActiveSlide(s.realIndex)}
              className="aspect-[16/9] max-h-[580px] w-full"
            >
              {property.images.map((img, i) => (
                <SwiperSlide key={`${property.id}-img-${i}`}>
                  <SafeImage
                    src={img}
                    alt={`${property.title} view ${i + 1}`}
                    fallbackTitle={property.title}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    className="w-full h-full object-cover"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {property.images.length > 1 && (
              <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => gallerySwiperRef.current?.slidePrev()}
                  aria-label="Previous gallery photo"
                  className="w-11 h-11 bg-[#101C2C]/80 text-white hover:bg-[#C6A66B] hover:text-[#101C2C] flex items-center justify-center transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => gallerySwiperRef.current?.slideNext()}
                  aria-label="Next gallery photo"
                  className="w-11 h-11 bg-[#101C2C]/80 text-white hover:bg-[#C6A66B] hover:text-[#101C2C] flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-3">
            {property.images.map((img, idx) => (
              <button
                key={`thumb-${idx}`}
                type="button"
                onClick={() => gallerySwiperRef.current?.slideToLoop(idx)}
                className={`aspect-[4/3] overflow-hidden border-2 transition-all ${
                  activeSlide === idx
                    ? 'border-[#C6A66B] opacity-100'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <SafeImage
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Key Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8 pt-8 border-t border-[#101C2C]/10 tabular-nums">
            <div className="flex items-center gap-3">
              <BedDouble className="w-5 h-5 text-[#C6A66B]" />
              <div>
                <p className="text-xs text-[#222222]/60">Configuration</p>
                <p className="text-base font-semibold text-[#101C2C]">
                  {property.bedrooms > 0 ? `${property.bedrooms} Bedrooms` : 'Contiguous Floor'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Bath className="w-5 h-5 text-[#C6A66B]" />
              <div>
                <p className="text-xs text-[#222222]/60">Bathrooms</p>
                <p className="text-base font-semibold text-[#101C2C]">
                  {property.bathrooms > 0 ? `${property.bathrooms} Bathrooms` : 'Executive Restrooms'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Maximize2 className="w-5 h-5 text-[#C6A66B]" />
              <div>
                <p className="text-xs text-[#222222]/60">Super / Carpet Area</p>
                <p className="text-base font-semibold text-[#101C2C]">
                  {property.areaSqFt.toLocaleString('en-IN')} sq. ft.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#C6A66B]" />
              <div>
                <p className="text-xs text-[#222222]/60">Completion Year</p>
                <p className="text-base font-semibold text-[#101C2C]">{property.yearBuilt}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Split: Specifications Left, Agent Advisory Right */}
      <section className="py-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Details Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Overview */}
              <div className="bg-white border border-[#101C2C]/10 p-7 sm:p-9">
                <h2 className="font-display text-3xl font-semibold text-[#101C2C] mb-4">
                  Architectural Overview
                </h2>
                <p className="text-base text-[#222222]/85 leading-relaxed mb-4">
                  {property.summary}
                </p>
                <p className="text-sm text-[#222222]/75 leading-relaxed">
                  {property.description}
                </p>

                <div className="mt-8 pt-6 border-t border-[#101C2C]/10">
                  <h3 className="font-display text-2xl font-semibold text-[#101C2C] mb-4">
                    Property Highlights
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {property.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2.5 text-sm text-[#222222]/80">
                        <Check className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Amenities */}
              <div className="bg-white border border-[#101C2C]/10 p-7 sm:p-9">
                <h2 className="font-display text-3xl font-semibold text-[#101C2C] mb-5">
                  Amenities &amp; Estate Privileges
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {property.amenities.map((amenity) => (
                    <div
                      key={amenity}
                      className="flex items-center gap-2.5 p-3.5 bg-[#F7F5F0] border border-[#101C2C]/10 text-xs sm:text-sm font-medium text-[#101C2C]"
                    >
                      <span className="w-1.5 h-1.5 bg-[#C6A66B] shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Interactive Floor Plans */}
              {activePlan && (
                <div className="bg-white border border-[#101C2C]/10 p-7 sm:p-9">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="font-display text-3xl font-semibold text-[#101C2C]">
                        Floor Plans &amp; Dimensions
                      </h2>
                      <p className="text-xs text-[#222222]/60 mt-1">
                        Illustrative architectural layout schematic (Sample Specification)
                      </p>
                    </div>

                    {property.floorPlans.length > 1 && (
                      <div className="flex flex-wrap gap-2">
                        {property.floorPlans.map((plan, idx) => (
                          <button
                            key={plan.id}
                            type="button"
                            onClick={() => setActivePlanIndex(idx)}
                            className={`px-3.5 py-2 text-xs font-semibold transition-colors ${
                              activePlanIndex === idx
                                ? 'bg-[#101C2C] text-white'
                                : 'bg-[#F7F5F0] text-[#101C2C] hover:bg-[#101C2C]/10'
                            }`}
                          >
                            {plan.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Architectural Blueprint Schematic SVG */}
                    <div className="md:col-span-6 bg-[#101C2C] p-6 border border-[#101C2C]/15">
                      <svg
                        viewBox="0 0 360 240"
                        className="w-full h-auto"
                        aria-label={`Architectural floor plan schematic for ${activePlan.label}`}
                      >
                        <rect
                          x="15"
                          y="15"
                          width="330"
                          height="210"
                          fill="none"
                          stroke="#C6A66B"
                          strokeWidth="2"
                        />
                        <line
                          x1="15"
                          y1="115"
                          x2="215"
                          y2="115"
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="215"
                          y1="15"
                          x2="215"
                          y2="225"
                          stroke="rgba(255,255,255,0.45)"
                          strokeWidth="1.2"
                        />
                        <line
                          x1="120"
                          y1="115"
                          x2="120"
                          y2="225"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="1.2"
                        />
                        <rect
                          x="22"
                          y="22"
                          width="186"
                          height="86"
                          fill="rgba(198,166,107,0.08)"
                        />
                        <text x="35" y="62" fill="#FFFFFF" fontSize="11" fontFamily="sans-serif">
                          PRIMARY LIVING / SALON
                        </text>
                        <text x="35" y="80" fill="#C6A66B" fontSize="9" fontFamily="monospace">
                          {activePlan.dimensions}
                        </text>
                        <text x="230" y="70" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif">
                          MASTER WING
                        </text>
                        <text x="32" y="170" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif">
                          DINING &amp; KITCHEN
                        </text>
                        <text x="230" y="170" fill="#FFFFFF" fontSize="10" fontFamily="sans-serif">
                          TERRACE / FOYER
                        </text>
                      </svg>
                    </div>

                    {/* Room Breakdown */}
                    <div className="md:col-span-6 space-y-3">
                      <div className="flex items-center justify-between pb-3 border-b border-[#101C2C]/10 text-xs tabular-nums">
                        <span className="font-semibold text-[#101C2C]">{activePlan.label}</span>
                        <span className="text-[#A6864C] font-semibold">
                          {activePlan.areaSqFt.toLocaleString('en-IN')} sq. ft.
                        </span>
                      </div>

                      {activePlan.rooms.map((room) => (
                        <div
                          key={room.name}
                          className="flex items-center justify-between py-2 border-b border-[#101C2C]/8 text-xs tabular-nums"
                        >
                          <span className="text-[#222222]/80">{room.name}</span>
                          <span className="font-medium text-[#101C2C]">{room.size}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Location Map & Nearby Facilities */}
              <div className="space-y-6">
                <InteractiveLocationMap
                  title={property.title}
                  locationLabel={property.location}
                  coordinatesLabel={`${property.coordinates.latLabel} · ${property.coordinates.lngLabel}`}
                  pinX={property.coordinates.pinX}
                  pinY={property.coordinates.pinY}
                  landmarks={property.nearbyFacilities.map((f) => ({
                    name: f.name,
                    distance: f.distance,
                  }))}
                />

                <div className="bg-white border border-[#101C2C]/10 p-7">
                  <h3 className="font-display text-2xl font-semibold text-[#101C2C] mb-4">
                    Nearby Landmarks &amp; Connectivity
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {property.nearbyFacilities.map((facility) => (
                      <div
                        key={facility.name}
                        className="flex items-center justify-between p-3.5 bg-[#F7F5F0] text-xs"
                      >
                        <div>
                          <p className="font-semibold text-[#101C2C]">{facility.name}</p>
                          <p className="text-[#222222]/60 mt-0.5">{facility.category}</p>
                        </div>
                        <span className="font-semibold text-[#A6864C] tabular-nums">
                          {facility.distance}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sticky Advisory & Contact Panel */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
              <div className="bg-white border border-[#101C2C]/12 p-6 sm:p-7">
                <div className="flex items-center gap-4 pb-5 mb-5 border-b border-[#101C2C]/10">
                  <div className="w-16 h-16 overflow-hidden bg-[#101C2C]/10 shrink-0">
                    <SafeImage
                      src={agent.image}
                      alt={agent.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#A6864C] font-semibold">
                      Lead Property Partner
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#101C2C]">
                      {agent.name}
                    </h3>
                    <p className="text-xs text-[#222222]/65">{agent.designation}</p>
                    <p className="text-xs font-medium text-[#101C2C] mt-1 tabular-nums">
                      {agent.phoneDemo}
                    </p>
                  </div>
                </div>

                {/* Primary Schedule & WhatsApp Actions */}
                <div className="grid grid-cols-1 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => openSiteVisitModal(property)}
                    className="w-full h-12 bg-[#C6A66B] text-[#101C2C] hover:bg-[#b79658] text-xs font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Schedule Site Visit</span>
                  </button>

                  <a
                    href={`https://wa.me/919977337274?text=${encodeURIComponent(
                      `Hello Abhishek Vishwakarma (LUXORA ESTATES), I am interested in ${property.title} (${property.location}).`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full h-11 border border-[#101C2C]/25 text-[#101C2C] hover:border-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Enquiry (+91 99773 37274)</span>
                  </a>
                </div>

                {/* Contact Agent Form */}
                {formSuccess ? (
                  <div className="bg-[#F7F5F0] p-5 text-center border border-[#101C2C]/10">
                    <CheckCircle2 className="w-9 h-9 text-[#C6A66B] mx-auto mb-2" />
                    <p className="font-display text-xl font-semibold text-[#101C2C] mb-1">
                      Dossier Requested
                    </p>
                    <p className="text-xs text-[#222222]/75">
                      {agent.name} will share the complete floor plans and title briefing via{' '}
                      {buyerEmail}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleAgentEnquiry} noValidate className="space-y-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#101C2C]">
                      Contact Property Agent
                    </p>

                    <input
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                    />
                    <input
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="Email Address *"
                      className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                    />
                    <input
                      type="tel"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      placeholder="Phone Number *"
                      className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                    />
                    <textarea
                      rows={3}
                      value={buyerMessage}
                      onChange={(e) => setBuyerMessage(e.target.value)}
                      className="w-full p-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-xs focus:outline-none focus:border-[#C6A66B]"
                    />

                    {formError && (
                      <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full h-11 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                    >
                      Request Private Dossier
                    </button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Similar Properties Carousel */}
      <section className="py-16 bg-white border-t border-[#101C2C]/10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-2">
                Continue Exploring
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C]">
                Similar Curated Properties
              </h2>
            </div>
            <Link
              to="/properties"
              className="text-xs font-semibold uppercase tracking-wider text-[#101C2C] hover:text-[#A6864C]"
            >
              View All →
            </Link>
          </div>

          <Swiper
            modules={[Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            pagination={{ clickable: true }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1140: { slidesPerView: 3 },
            }}
            className="luxora-carousel pb-12"
          >
            {similarProperties.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <PropertyCard property={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </div>
  );
};

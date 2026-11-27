# LUXORA ESTATES

**Discover Exceptional Living.**

LUXORA ESTATES is a luxury real estate web application built with React, TypeScript, Vite, Tailwind CSS, and Swiper.js. It showcases curated sample residential estates, sky penthouses, coastal villas, independent bungalows, residential plots, and Grade-A commercial properties across India's premier metropolitan corridors.

---

## Features

- **Cinematic Hero Showcase**: Full-screen `Swiper` fade carousel with autoplay, pause-on-hover, progress indicator, and slide-specific calls to action.
- **Advanced Property Search & Filtering**: Buy / Rent segmented toggle with dynamic INR budget ranges (Crores for sale, Lakhs/month for lease), city, property category, bedroom count, keyword search, and sorting.
- **Multi-Page Navigation**:
  - `/` — Editorial homepage with Hero, Overlapping Search, Featured Properties Carousel, Property Categories, About Company, Marquee Projects, Why Choose Us, Client Testimonials, Real Estate Experts, Latest Insights, and Contact & Enquiry.
  - `/properties` — Full property directory with URL-synced filters, sorting, loading shimmer, and empty search state.
  - `/properties/:slug` — Property detail view featuring a Swiper image gallery, interactive floor plan tabs with schematic blueprints, amenities, interactive location vicinity map, agent enquiry form, site visit scheduling, WhatsApp link, and similar properties carousel.
  - `/projects` — Marquee residential and commercial developments with city filtering.
  - `/about` — Company advisory philosophy, institutional track record, trust pillars, leadership team, and client testimonials.
  - `/insights` & `/insights/:slug` — Real estate research articles and market briefings with category filters.
  - `/wishlist` — Saved properties collection persisted in `localStorage`.
  - `/contact` — Regional demo advisory offices, interactive location map, and validated enquiry form.
- **Interactive Modals & Concierge Tools**: Client Login / Registration demo portal, Private Site Visit scheduler, Quick Search overlay, Direct Advisor consultation modal, and Legal Policy modals.

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: React Router DOM (`react-router-dom`)
- **Carousels & Sliders**: Swiper.js (`swiper`)
- **Icons**: Lucide React (`lucide-react`)
- **Typography**: Cormorant Garamond (Display) & Plus Jakarta Sans (Body)

---

## Project Structure

```text
├── index.html                   # Entry HTML with SEO/OpenGraph metadata & Google Fonts
├── metadata.json                # Application metadata
├── package.json                 # Dependencies and scripts
├── vite.config.ts               # Vite configuration
└── src/
    ├── App.tsx                  # Root router, layout shell, and scroll helpers
    ├── index.css                # Tailwind CSS import, theme tokens, and Swiper styles
    ├── main.tsx                 # React DOM entry point
    ├── assets/images/           # Curated architectural & portrait imagery
    ├── components/              # Reusable UI sections, navbar, cards, modals, and footer
    ├── context/AppContext.tsx   # Wishlist, demo auth session, modals, and toast state
    ├── data/mockData.ts         # Sample Indian real estate listings, projects, team & insights
    ├── pages/                   # Route-level page components
    └── types/realEstate.ts      # TypeScript interfaces for properties, filters, and content
```

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   The app runs on `http://localhost:3000`.

3. **Type-check and lint**

   ```bash
   npm run lint
   ```

4. **Build for production**

   ```bash
   npm run build
   ```

---

## Demo Notice

All property listings, RERA identifiers, INR valuations, advisory office addresses, and phone numbers presented in this application are fictional sample data for demonstration purposes.

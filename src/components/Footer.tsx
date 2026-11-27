import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Check, Mail, MapPin, Phone } from 'lucide-react';
import { CATEGORY_CARDS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setLegalModalType, showToast } = useApp();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Subscribed to LUXORA Private Market Briefings');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101C2C] text-white border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Column 1: Brand & About */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="font-display text-2xl font-semibold tracking-[0.14em] uppercase text-white block"
            >
              LUXORA ESTATES
            </Link>
            <p className="text-xs uppercase tracking-[0.18em] text-[#C6A66B]">
              Discover Exceptional Living.
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Private client real estate advisory curating residential landmarks, seafront villas,
              and institutional Grade-A commercial investments across India’s prime corridors.
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-white/70">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C6A66B] transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C6A66B] transition-colors"
              >
                LinkedIn
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#C6A66B] transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A66B] mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/properties?intent=buy" className="hover:text-white transition-colors">
                  Buy Residences
                </Link>
              </li>
              <li>
                <Link to="/properties?intent=rent" className="hover:text-white transition-colors">
                  Luxury Rentals
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Marquee Projects
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/insights" className="hover:text-white transition-colors">
                  Market Insights
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Advisory
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Property Categories */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A66B] mb-4">
              Property Categories
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              {CATEGORY_CARDS.map((cat) => (
                <li key={cat.title}>
                  <Link
                    to={`/properties?category=${encodeURIComponent(cat.title)}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Newsletter */}
          <div className="lg:col-span-3 space-y-5">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A66B] mb-4">
                Advisory Desk
              </h4>
              <ul className="space-y-2.5 text-xs text-white/75 leading-relaxed">
                <li className="text-white font-medium">
                  Abhishek Vishwakarma · Principal Advisor
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                  <span>Level 18, One Crest Gallery, G-Block BKC, Mumbai 400051 (Demo)</span>
                </li>
                <li className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#C6A66B] shrink-0" />
                  <a href="tel:+919977337274" className="hover:text-[#C6A66B] transition-colors">
                    +91 99773 37274
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C6A66B] shrink-0" />
                  <span>abhishek.vishwakarma@luxoraestates.demo</span>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-2">
                Private Market Dispatch
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-[#C6A66B] py-2">
                  <Check className="w-4 h-4" />
                  <span>Subscribed to quarterly research briefs.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2">
                  <div className="flex">
                    <input
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Email address"
                      aria-label="Newsletter email address"
                      className="flex-1 h-10 px-3 bg-white/5 border border-white/15 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-[#C6A66B]"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 bg-[#C6A66B] text-[#101C2C] text-xs font-semibold uppercase tracking-wider hover:bg-[#d5b77f] transition-colors shrink-0"
                    >
                      Join
                    </button>
                  </div>
                  {emailError && <p className="text-[11px] text-amber-300">{emailError}</p>}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} LUXORA ESTATES. All rights reserved.</p>
            <p>
              All properties, valuations, and advisory offices displayed are sample demonstration
              listings.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModalType('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModalType('terms')}
              className="hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-[#C6A66B] hover:text-white transition-colors"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

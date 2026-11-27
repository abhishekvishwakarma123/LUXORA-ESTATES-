import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Search,
  User,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORY_CARDS } from '../data/mockData';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const {
    wishlist,
    user,
    logoutUser,
    setAuthModalOpen,
    openSiteVisitModal,
    setSearchModalOpen,
  } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [buyDropdownOpen, setBuyDropdownOpen] = useState(false);

  const isHomePage = pathname === '/';
  const useTransparentStyle = isHomePage && !scrolled && !mobileMenuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setBuyDropdownOpen(false);
  }, [pathname]);

  const navLinkClass = (active: boolean) =>
    `relative py-1 text-[13px] font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${
      useTransparentStyle
        ? active
          ? 'text-[#C6A66B]'
          : 'text-white/90 hover:text-white'
        : active
          ? 'text-[#101C2C] font-semibold'
          : 'text-[#222222]/80 hover:text-[#101C2C]'
    }`;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        useTransparentStyle
          ? 'bg-gradient-to-b from-[#101C2C]/80 via-[#101C2C]/40 to-transparent text-white'
          : 'bg-white/95 backdrop-blur-md text-[#101C2C] border-b border-[#101C2C]/10 shadow-sm'
      }`}
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Wordmark */}
        <Link
          to="/"
          className={`font-display text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase whitespace-nowrap shrink-0 transition-colors ${
            useTransparentStyle ? 'text-white' : 'text-[#101C2C]'
          }`}
        >
          LUXORA ESTATES
        </Link>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-7"
        >
          <NavLink to="/" className={({ isActive }) => navLinkClass(isActive)}>
            Home
          </NavLink>

          <div
            className="relative"
            onMouseEnter={() => setBuyDropdownOpen(true)}
            onMouseLeave={() => setBuyDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => navigate('/properties?intent=buy')}
              className={`flex items-center gap-1 ${navLinkClass(
                pathname.startsWith('/properties')
              )}`}
              aria-expanded={buyDropdownOpen}
            >
              <span>Buy</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-75" />
            </button>

            {buyDropdownOpen && (
              <div className="absolute top-full left-0 pt-3 w-64">
                <div className="bg-white text-[#222222] border border-[#101C2C]/10 shadow-xl py-2">
                  <Link
                    to="/properties?intent=buy"
                    className="block px-4 py-2.5 text-xs font-semibold text-[#101C2C] hover:bg-[#F7F5F0] border-b border-[#101C2C]/10"
                  >
                    All Properties for Sale
                  </Link>
                  {CATEGORY_CARDS.map((cat) => (
                    <Link
                      key={cat.title}
                      to={`/properties?category=${encodeURIComponent(cat.title)}`}
                      className="block px-4 py-2 text-xs text-[#222222]/85 hover:text-[#101C2C] hover:bg-[#F7F5F0] transition-colors"
                    >
                      {cat.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/properties?intent=rent"
            className={navLinkClass(false)}
          >
            Rent
          </Link>

          <Link
            to="/properties?category=Commercial%20Spaces"
            className={navLinkClass(false)}
          >
            Commercial
          </Link>

          <NavLink
            to="/projects"
            className={({ isActive }) => navLinkClass(isActive)}
          >
            Projects
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) => navLinkClass(isActive)}
          >
            About Us
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) => navLinkClass(isActive)}
          >
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setSearchModalOpen(true)}
            aria-label="Search properties"
            className={`w-10 h-10 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#C6A66B] ${
              useTransparentStyle
                ? 'text-white/90 hover:text-[#C6A66B]'
                : 'text-[#101C2C]/80 hover:text-[#101C2C]'
            }`}
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Saved properties (${wishlist.length})`}
            className={`relative w-10 h-10 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#C6A66B] ${
              useTransparentStyle
                ? 'text-white/90 hover:text-[#C6A66B]'
                : 'text-[#101C2C]/80 hover:text-[#101C2C]'
            }`}
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-[#C6A66B] text-[#101C2C] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </Link>

          {user ? (
            <div className="hidden md:flex items-center gap-2">
              <span
                className={`text-xs font-medium whitespace-nowrap max-w-[110px] truncate ${
                  useTransparentStyle ? 'text-white/90' : 'text-[#101C2C]'
                }`}
              >
                {user.name}
              </span>
              <button
                type="button"
                onClick={logoutUser}
                aria-label="Sign out"
                className={`w-9 h-9 flex items-center justify-center transition-colors ${
                  useTransparentStyle
                    ? 'text-white/80 hover:text-[#C6A66B]'
                    : 'text-[#101C2C]/70 hover:text-[#101C2C]'
                }`}
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#C6A66B] ${
                useTransparentStyle
                  ? 'text-white/90 hover:text-[#C6A66B]'
                  : 'text-[#101C2C] hover:text-[#A6864C]'
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Login / Register</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => openSiteVisitModal(null)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 bg-[#C6A66B] text-[#101C2C] hover:bg-[#b59457] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A66B]"
          >
            Schedule a Visit
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className={`xl:hidden w-11 h-11 flex items-center justify-center transition-colors ${
              useTransparentStyle ? 'text-white' : 'text-[#101C2C]'
            }`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#101C2C] text-white border-t border-white/10 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="px-6 py-6 flex flex-col gap-1">
            {[
              { label: 'Home', to: '/' },
              { label: 'Buy Properties', to: '/properties?intent=buy' },
              { label: 'Rent Properties', to: '/properties?intent=rent' },
              { label: 'Commercial & Office', to: '/properties?category=Commercial%20Spaces' },
              { label: 'Marquee Projects', to: '/projects' },
              { label: 'Insights & Journal', to: '/insights' },
              { label: 'About Us', to: '/about' },
              { label: 'Contact & Advisory', to: '/contact' },
              { label: `Saved Collection (${wishlist.length})`, to: '/wishlist' },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-base font-medium text-white/90 hover:text-[#C6A66B] border-b border-white/10 transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-5 flex flex-col gap-3">
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logoutUser();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3 px-4 border border-white/20 text-sm font-medium text-white hover:border-[#C6A66B] transition-colors"
                >
                  Sign Out ({user.name})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="w-full py-3 px-4 border border-white/20 text-sm font-medium text-white hover:border-[#C6A66B] transition-colors"
                >
                  Login / Register
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openSiteVisitModal(null);
                }}
                className="w-full py-3.5 px-4 bg-[#C6A66B] text-[#101C2C] text-xs font-semibold uppercase tracking-wider"
              >
                Schedule a Visit
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

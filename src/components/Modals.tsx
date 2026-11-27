import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PROPERTIES } from '../data/mockData';

export const Modals: React.FC = () => {
  const {
    authModalOpen,
    setAuthModalOpen,
    loginUser,
    siteVisitModalOpen,
    siteVisitProperty,
    closeSiteVisitModal,
    searchModalOpen,
    setSearchModalOpen,
    advisorModalAgent,
    setAdvisorModalAgent,
    legalModalType,
    setLegalModalType,
    showToast,
  } = useApp();

  const navigate = useNavigate();

  // Auth modal state
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');

  // Site Visit state
  const [visitName, setVisitName] = useState('');
  const [visitEmail, setVisitEmail] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitPropertyId, setVisitPropertyId] = useState('');
  const [visitDate, setVisitDate] = useState('2026-11-28');
  const [visitSlot, setVisitSlot] = useState('11:00 AM');
  const [visitConfirmed, setVisitConfirmed] = useState(false);
  const [visitError, setVisitError] = useState('');

  // Quick search modal state
  const [quickQuery, setQuickQuery] = useState('');

  // Advisor contact state
  const [advName, setAdvName] = useState('');
  const [advEmail, setAdvEmail] = useState('');
  const [advMessage, setAdvMessage] = useState('');
  const [advSent, setAdvSent] = useState(false);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail.trim())) {
      setAuthError('Please enter a valid email address.');
      return;
    }
    if (authPassword.trim().length < 6) {
      setAuthError('Password must be at least 6 characters.');
      return;
    }
    if (authTab === 'register' && authName.trim().length < 2) {
      setAuthError('Please enter your full name.');
      return;
    }

    loginUser({
      name: authTab === 'register' ? authName.trim() : authEmail.split('@')[0],
      email: authEmail.trim(),
      phone: authPhone.trim() || '+91 98200 00000',
    });
    setAuthName('');
    setAuthEmail('');
    setAuthPhone('');
    setAuthPassword('');
  };

  const handleVisitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVisitError('');

    if (visitName.trim().length < 2) {
      setVisitError('Please provide your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(visitEmail.trim())) {
      setVisitError('Please provide a valid email address.');
      return;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(visitPhone.trim())) {
      setVisitError('Please enter a valid phone number.');
      return;
    }

    setVisitConfirmed(true);
    showToast('Private site visit request registered.');
  };

  const resetAndCloseVisit = () => {
    setVisitConfirmed(false);
    setVisitError('');
    closeSiteVisitModal();
  };

  const quickMatches = quickQuery.trim()
    ? PROPERTIES.filter(
        (p) =>
          p.title.toLowerCase().includes(quickQuery.toLowerCase()) ||
          p.location.toLowerCase().includes(quickQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(quickQuery.toLowerCase())
      ).slice(0, 5)
    : PROPERTIES.slice(0, 4);

  const handleAdvisorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!advName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(advEmail.trim())) {
      return;
    }
    setAdvSent(true);
    showToast(`Private message sent to ${advisorModalAgent?.name}`);
  };

  return (
    <>
      {/* 1. Login / Register Modal */}
      {authModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          <div className="bg-white w-full max-w-md border border-[#101C2C]/15 shadow-2xl p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setAuthModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[#101C2C]/70 hover:text-[#101C2C]"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-semibold mb-2">
              LUXORA Private Portal
            </p>
            <h2
              id="auth-modal-title"
              className="font-display text-3xl font-semibold text-[#101C2C] mb-5"
            >
              {authTab === 'login' ? 'Client Sign In' : 'Create Private Account'}
            </h2>

            <div className="grid grid-cols-2 bg-[#F7F5F0] p-1 mb-6 border border-[#101C2C]/10">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setAuthError('');
                }}
                className={`py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  authTab === 'login'
                    ? 'bg-[#101C2C] text-white'
                    : 'text-[#222222]/70 hover:text-[#101C2C]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('register');
                  setAuthError('');
                }}
                className={`py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                  authTab === 'register'
                    ? 'bg-[#101C2C] text-white'
                    : 'text-[#222222]/70 hover:text-[#101C2C]'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authTab === 'register' && (
                <div>
                  <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                    className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="client@domain.com"
                  className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              {authTab === 'register' && (
                <div>
                  <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={authPhone}
                    onChange={(e) => setAuthPhone(e.target.value)}
                    placeholder="+91 98200 00000"
                    className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                />
              </div>

              {authError && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                {authTab === 'login' ? 'Sign In to Portal' : 'Complete Registration'}
              </button>

              <p className="text-[11px] text-[#222222]/55 text-center pt-1">
                Demo client authentication stored locally in your browser session.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* 2. Site Visit Booking Modal */}
      {siteVisitModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="visit-modal-title"
        >
          <div className="bg-white w-full max-w-lg border border-[#101C2C]/15 shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={resetAndCloseVisit}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[#101C2C]/70 hover:text-[#101C2C]"
            >
              <X className="w-5 h-5" />
            </button>

            {visitConfirmed ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#C6A66B] mx-auto mb-4" />
                <h2 className="font-display text-3xl font-semibold text-[#101C2C] mb-2">
                  Private Viewing Scheduled
                </h2>
                <p className="text-sm text-[#222222]/75 leading-relaxed mb-6">
                  Thank you, {visitName}. A senior LUXORA ESTATES partner will confirm your
                  chauffeur-assisted site tour for{' '}
                  <span className="font-semibold text-[#101C2C]">{visitDate}</span> at{' '}
                  <span className="font-semibold text-[#101C2C]">{visitSlot}</span>.
                </p>
                <button
                  type="button"
                  onClick={resetAndCloseVisit}
                  className="px-7 py-3 bg-[#101C2C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#C6A66B] hover:text-[#101C2C] transition-colors"
                >
                  Return to Portfolio
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-semibold mb-2">
                  Private Concierge Viewing
                </p>
                <h2
                  id="visit-modal-title"
                  className="font-display text-3xl font-semibold text-[#101C2C] mb-2"
                >
                  Schedule a Site Visit
                </h2>
                <p className="text-xs text-[#222222]/65 mb-6">
                  {siteVisitProperty
                    ? `Selected Residence: ${siteVisitProperty.title} · ${siteVisitProperty.location}`
                    : 'Arrange a private inspection with our senior advisory partners.'}
                </p>

                <form onSubmit={handleVisitSubmit} className="space-y-4">
                  {!siteVisitProperty && (
                    <div>
                      <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                        Property of Interest
                      </label>
                      <select
                        value={visitPropertyId}
                        onChange={(e) => setVisitPropertyId(e.target.value)}
                        className="w-full h-11 px-3 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                      >
                        <option value="">General Portfolio Consultation</option>
                        {PROPERTIES.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.title} ({p.city})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={visitName}
                        onChange={(e) => setVisitName(e.target.value)}
                        placeholder="Your name"
                        className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={visitPhone}
                        onChange={(e) => setVisitPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={visitEmail}
                      onChange={(e) => setVisitEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#222222]/80 mb-1.5">
                        Preferred Time
                      </label>
                      <select
                        value={visitSlot}
                        onChange={(e) => setVisitSlot(e.target.value)}
                        className="w-full h-11 px-3 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                      >
                        <option value="10:30 AM">10:30 AM (Morning)</option>
                        <option value="11:00 AM">11:00 AM (Midday)</option>
                        <option value="03:30 PM">03:30 PM (Afternoon)</option>
                        <option value="05:30 PM">05:30 PM (Sunset Viewing)</option>
                      </select>
                    </div>
                  </div>

                  {visitError && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2">
                      {visitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full h-12 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4" />
                    <span>Confirm Viewing Request</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* 3. Quick Search Overlay */}
      {searchModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/80 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick property search"
        >
          <div className="bg-white w-full max-w-2xl border border-[#101C2C]/15 shadow-2xl p-6 sm:p-7 relative">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#101C2C]/10">
              <div className="flex items-center gap-3 flex-1">
                <Search className="w-5 h-5 text-[#C6A66B] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Search by city, micro-market, villa, penthouse, or BKC..."
                  className="w-full text-base text-[#101C2C] placeholder:text-[#222222]/45 focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                aria-label="Close search"
                className="w-10 h-10 flex items-center justify-center text-[#101C2C]/70 hover:text-[#101C2C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="pt-4 space-y-2 max-h-80 overflow-y-auto">
              {quickMatches.length === 0 ? (
                <p className="text-sm text-[#222222]/60 py-6 text-center">
                  No matching sample residences found for "{quickQuery}".
                </p>
              ) : (
                quickMatches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSearchModalOpen(false);
                      setQuickQuery('');
                      navigate(`/properties/${item.slug}`);
                    }}
                    className="w-full text-left flex items-center justify-between gap-4 p-3 hover:bg-[#F7F5F0] transition-colors border border-transparent hover:border-[#101C2C]/10"
                  >
                    <div>
                      <p className="font-display text-lg font-semibold text-[#101C2C]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#222222]/65">
                        {item.location} · {item.category}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-[#A6864C] tabular-nums whitespace-nowrap">
                      {item.priceFormatted}
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="pt-4 mt-3 border-t border-[#101C2C]/10 flex justify-between items-center">
              <span className="text-xs text-[#222222]/55">
                All listings shown are curated sample properties.
              </span>
              <button
                type="button"
                onClick={() => {
                  const q = quickQuery.trim();
                  setSearchModalOpen(false);
                  setQuickQuery('');
                  navigate(q ? `/properties?keyword=${encodeURIComponent(q)}` : '/properties');
                }}
                className="text-xs font-semibold uppercase tracking-wider text-[#101C2C] hover:text-[#A6864C]"
              >
                Open Full Directory →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. Advisor Contact Modal */}
      {advisorModalAgent && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-md border border-[#101C2C]/15 shadow-2xl p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => {
                setAdvSent(false);
                setAdvisorModalAgent(null);
              }}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[#101C2C]/70 hover:text-[#101C2C]"
            >
              <X className="w-5 h-5" />
            </button>

            {advSent ? (
              <div className="py-6 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#C6A66B] mx-auto mb-3" />
                <h3 className="font-display text-2xl font-semibold text-[#101C2C] mb-2">
                  Enquiry Dispatched
                </h3>
                <p className="text-sm text-[#222222]/75 mb-6">
                  {advisorModalAgent.name} ({advisorModalAgent.designation}) will respond to your
                  brief shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAdvSent(false);
                    setAdvisorModalAgent(null);
                  }}
                  className="px-6 py-2.5 bg-[#101C2C] text-white text-xs font-semibold uppercase tracking-wider"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C6A66B] font-semibold mb-1">
                  Direct Partner Consultation
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#101C2C]">
                  {advisorModalAgent.name}
                </h3>
                <p className="text-xs text-[#222222]/65 mb-5">
                  {advisorModalAgent.designation} · {advisorModalAgent.phoneDemo}
                </p>

                <form onSubmit={handleAdvisorSubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    value={advName}
                    onChange={(e) => setAdvName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                  <input
                    type="email"
                    required
                    value={advEmail}
                    onChange={(e) => setAdvEmail(e.target.value)}
                    placeholder="Your Email Address"
                    className="w-full h-11 px-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                  <textarea
                    rows={3}
                    value={advMessage}
                    onChange={(e) => setAdvMessage(e.target.value)}
                    placeholder="Share your preferred city, budget, or property requirement..."
                    className="w-full p-3.5 bg-[#F7F5F0] border border-[#101C2C]/15 text-sm focus:outline-none focus:border-[#C6A66B]"
                  />
                  <button
                    type="submit"
                    className="w-full h-11 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Send Direct Message
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* 5. Legal Policy Modal (Privacy / Terms) */}
      {legalModalType && (
        <div
          className="fixed inset-0 z-50 bg-[#101C2C]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-xl border border-[#101C2C]/15 shadow-2xl p-6 sm:p-8 relative max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setLegalModalType(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-[#101C2C]/70 hover:text-[#101C2C]"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-[11px] uppercase tracking-[0.16em] text-[#C6A66B] font-semibold mb-2">
              LUXORA ESTATES · Compliance
            </p>
            <h3 className="font-display text-3xl font-semibold text-[#101C2C] mb-4">
              {legalModalType === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <div className="space-y-3 text-sm text-[#222222]/80 leading-relaxed">
              <p>
                LUXORA ESTATES treats every client enquiry, portfolio preference, and viewing
                request with strict confidentiality. Contact details submitted through our forms are
                used exclusively within this demonstration interface.
              </p>
              <p>
                All properties, RERA identifiers, office addresses, phone numbers, and INR
                valuations presented across this website are sample demonstration listings curated
                to illustrate a luxury real estate advisory platform.
              </p>
              <p>
                Architectural specifications, floor plans, and indicative yields are for illustrative
                preview only and do not constitute a binding offer of sale or lease.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

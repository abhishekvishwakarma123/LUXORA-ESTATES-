import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PROPERTIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { InteractiveLocationMap } from './InteractiveLocationMap';

export const ContactEnquirySection: React.FC = () => {
  const { showToast } = useApp();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interestedProperty, setInterestedProperty] = useState('');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s()-]{8,18}$/.test(phone.trim())) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (message.trim().length < 8) {
      setErrorMsg('Please include a brief note about your enquiry.');
      return;
    }

    setSubmitted(true);
    showToast('Enquiry received. Our private client desk will respond shortly.');
  };

  return (
    <section id="contact-section" className="py-20 lg:py-24 bg-white border-t border-[#101C2C]/10">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Advisory Office & Interactive Map */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A6864C] mb-3">
                Connect With Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#101C2C] leading-tight [text-wrap:balance] mb-4">
                Speak With Our Private Advisory Desk
              </h2>
              <p className="text-sm text-[#222222]/75 leading-relaxed">
                Arrange a confidential portfolio briefing, property valuation, or private viewing at
                any of our regional galleries.
              </p>
            </div>

            <div className="space-y-4 py-6 border-y border-[#101C2C]/10 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#101C2C]">
                    Abhishek Vishwakarma · Principal Advisor
                  </p>
                  <p className="text-xs text-[#222222]/70 mt-0.5">
                    Level 18, One Crest Tower, G-Block, Bandra Kurla Complex, Mumbai 400051 (Demo)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 tabular-nums">
                <Phone className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" />
                <div>
                  <a
                    href="tel:+919977337274"
                    className="font-semibold text-[#101C2C] hover:text-[#A6864C] transition-colors"
                  >
                    +91 99773 37274
                  </a>
                  <p className="text-xs text-[#222222]/65">Monday – Sunday · 9:30 AM – 7:30 PM IST</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-[#101C2C]">abhishek.vishwakarma@luxoraestates.demo</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/919977337274?text=Hello%20Abhishek%20Vishwakarma%20(LUXORA%20ESTATES)%2C%20I%20would%20like%20to%20enquire%20about%20a%20property."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Concierge Enquiry</span>
            </a>

            <InteractiveLocationMap
              title="LUXORA Flagship Gallery"
              locationLabel="Bandra Kurla Complex, Mumbai"
              coordinatesLabel="19.0653° N · 72.8655° E"
              pinX={52}
              pinY={45}
              landmarks={[
                { name: 'Jio World Plaza', distance: '3 mins' },
                { name: 'BKC Metro', distance: '5 mins' },
                { name: 'Sea Link Entry', distance: '8 mins' },
                { name: 'Mumbai Airport', distance: '16 mins' },
              ]}
            />
          </div>

          {/* Right: Validated Enquiry Form */}
          <div className="lg:col-span-7 bg-[#F7F5F0] border border-[#101C2C]/12 p-7 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#C6A66B] mx-auto mb-4" />
                <h3 className="font-display text-3xl font-semibold text-[#101C2C] mb-2">
                  Thank You, {fullName}
                </h3>
                <p className="text-sm text-[#222222]/75 max-w-md mx-auto leading-relaxed mb-7">
                  Your enquiry has been logged with our advisory partners. A dedicated specialist
                  will reach out on {phone} or via {email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setEmail('');
                    setPhone('');
                    setInterestedProperty('');
                    setMessage('');
                  }}
                  className="px-6 py-3 bg-[#101C2C] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#C6A66B] hover:text-[#101C2C] transition-colors"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A6864C] mb-1">
                    Confidential Enquiry
                  </p>
                  <h3 className="font-display text-3xl font-semibold text-[#101C2C]">
                    Request Private Consultation
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullname"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/70 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g., Vikramaditya Rao"
                      className="w-full h-12 px-4 bg-white border border-[#101C2C]/15 text-sm text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/70 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full h-12 px-4 bg-white border border-[#101C2C]/15 text-sm text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/70 mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 00000"
                      className="w-full h-12 px-4 bg-white border border-[#101C2C]/15 text-sm text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-property"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/70 mb-2"
                    >
                      Interested Property
                    </label>
                    <select
                      id="contact-property"
                      value={interestedProperty}
                      onChange={(e) => setInterestedProperty(e.target.value)}
                      className="w-full h-12 px-4 bg-white border border-[#101C2C]/15 text-sm text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
                    >
                      <option value="">General Advisory / Custom Mandate</option>
                      {PROPERTIES.map((prop) => (
                        <option key={prop.id} value={prop.title}>
                          {prop.title} ({prop.city})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#222222]/70 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your preferred locations, budget band, timeline, or investment objectives..."
                    className="w-full p-4 bg-white border border-[#101C2C]/15 text-sm text-[#101C2C] focus:outline-none focus:border-[#C6A66B]"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-xs text-red-700 bg-red-50 border border-red-200 px-4 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-[11px] text-[#222222]/55">
                    Demo enquiry form · Protected under strict client confidentiality.
                  </p>
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#101C2C] text-white hover:bg-[#C6A66B] hover:text-[#101C2C] text-xs font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
                  >
                    Submit Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, Phone, MapPin, Clock, Send } from 'lucide-react';
import { EXPEDITIONS } from '../data/expeditionsData';
import { BrandWordmark } from './BrandLogo';

export interface InquiryPrefill {
  expedition: string;
  preferredDate: string;
  notes: string;
  timestamp: number;
}

interface ConciergeFooterSectionProps {
  prefill: InquiryPrefill | null;
}

const CERTIFICATION_LEVELS = [
  'Discover Scuba',
  'Open Water',
  'Advanced Open Water',
  'Rescue / Divemaster',
  'Technical / CCR',
];

const EXPEDITION_OPTIONS = [
  ...EXPEDITIONS.map((e) => e.title),
  'Custom Private Multi-Day Charter',
];

export const ConciergeFooterSection: React.FC<ConciergeFooterSectionProps> = ({
  prefill,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [certification, setCertification] = useState('Advanced Open Water');
  const [expedition, setExpedition] = useState(EXPEDITION_OPTIONS[0]);
  const [preferredDate, setPreferredDate] = useState('');
  const [requests, setRequests] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [prefillBanner, setPrefillBanner] = useState<string | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Sync incoming prefill from Expedition Drawer or Dive Calendar
  useEffect(() => {
    if (!prefill) return;
    setSubmittedRef(null);
    if (prefill.expedition) {
      setExpedition(prefill.expedition);
    }
    if (prefill.preferredDate) {
      setPreferredDate(prefill.preferredDate);
    }
    if (prefill.notes) {
      setRequests(prefill.notes);
    }
    setPrefillBanner(
      `Pre-selected: ${prefill.expedition}${
        prefill.preferredDate ? ` · ${prefill.preferredDate}` : ''
      }`
    );
  }, [prefill]);

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!preferredDate.trim()) {
      nextErrors.preferredDate = 'Please provide preferred expedition dates.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const code = `DDA-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
    setPrefillBanner(null);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail.trim())) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <>
      {/* Section 7A: Direct Concierge Inquiry */}
      <section id="inquiries" className="relative py-24 sm:py-32 bg-[#0B132B]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Column: Concierge Desk Context */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.22em] text-[#7CC4F8] uppercase mb-3">
                06. Direct Concierge Desk
              </p>
              <h2 className="font-display font-extralight uppercase tracking-[0.2em] text-3xl sm:text-4xl lg:text-[42px] text-[#F0F4F8] leading-tight [text-wrap:balance]">
                Reserve Your Expedition
              </h2>

              <p className="mt-5 text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
                Every charter is calibrated to your certification profile, tidal windows, and
                underwater objectives. Submit your itinerary preferences below and our Port Douglas
                expedition director will respond within two hours.
              </p>

              <div className="mt-10 space-y-6 border-t border-white/10 pt-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-[#7CC4F8] mt-0.5 shrink-0" strokeWidth={1.35} />
                  <div>
                    <div className="font-display text-xs uppercase tracking-[0.18em] text-[#F0F4F8]">
                      Private Marina Departures
                    </div>
                    <p className="mt-1 text-sm text-[#94A3B8]">
                      Crystalbrook Superyacht Marina, Port Douglas &amp; Cairns Reef Fleet Terminal
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#7CC4F8]/90">
                      16&deg;28&prime;59&Prime;S &middot; 145&deg;27&prime;42&Prime;E
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-[#7CC4F8] mt-0.5 shrink-0" strokeWidth={1.35} />
                  <div>
                    <div className="font-display text-xs uppercase tracking-[0.18em] text-[#F0F4F8]">
                      Direct Expedition Line &amp; WhatsApp
                    </div>
                    <p className="mt-1 font-mono text-sm text-[#CBD5E1]">+61 7 4099 8420</p>
                    <p className="mt-0.5 text-xs text-[#94A3B8]">
                      concierge@deepdiveaustralia.com.au
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-[#7CC4F8] mt-0.5 shrink-0" strokeWidth={1.35} />
                  <div>
                    <div className="font-display text-xs uppercase tracking-[0.18em] text-[#F0F4F8]">
                      Operations &amp; Gas Lab Hours
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#94A3B8]">
                      Daily 05:30 – 21:00 AEST &middot; 24/7 Satellite Charter Desk
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Glassmorphic Inquiry Form */}
            <div className="lg:col-span-7 glass-surface rounded-sm p-6 sm:p-9">
              {submittedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="py-10 text-center flex flex-col items-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#3A86C8]/20 border border-[#7CC4F8]/50 flex items-center justify-center text-[#7CC4F8] biolum-glow">
                    <Check className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <p className="mt-5 font-mono text-xs tracking-[0.2em] uppercase text-[#7CC4F8]">
                    Concierge Dossier Logged &middot; {submittedRef}
                  </p>
                  <h3 className="mt-2 font-display font-light uppercase tracking-[0.18em] text-2xl text-[#F0F4F8]">
                    Callback Request Confirmed
                  </h3>
                  <p className="mt-3 max-w-md text-sm text-[#94A3B8] leading-relaxed">
                    Thank you, <span className="text-[#F0F4F8]">{fullName}</span>. Our expedition
                    director has received your request for{' '}
                    <span className="text-[#F0F4F8]">{expedition}</span> ({preferredDate}) and will
                    contact <span className="text-[#F0F4F8]">{email}</span> shortly with current
                    berth availability and tailored gas logistics.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFullName('');
                      setEmail('');
                      setPreferredDate('');
                      setRequests('');
                    }}
                    className="mt-8 px-6 py-2.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F0F4F8] bg-[#1C2541] hover:bg-[#3A86C8] border border-white/15 rounded-sm transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                  {prefillBanner && (
                    <div className="px-4 py-3 bg-[#3A86C8]/15 border border-[#3A86C8]/45 rounded-sm flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-[#BAE6FD]">{prefillBanner}</span>
                      <button
                        type="button"
                        onClick={() => setPrefillBanner(null)}
                        className="font-mono text-[11px] text-[#94A3B8] hover:text-[#F0F4F8] cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block font-mono text-[11px] tracking-[0.14em] uppercase text-[#94A3B8] mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inquiry-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
                        }}
                        placeholder="e.g. Alistair Kensington"
                        className="w-full bg-[#0B132B]/80 border border-white/15 focus:border-[#3A86C8] focus:outline-none rounded-sm px-4 py-3 text-sm text-[#F0F4F8] placeholder:text-[#64748B] transition-colors"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 font-mono text-[11px] text-[#F43F5E]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block font-mono text-[11px] tracking-[0.14em] uppercase text-[#94A3B8] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        placeholder="alistair@domain.com.au"
                        className="w-full bg-[#0B132B]/80 border border-white/15 focus:border-[#3A86C8] focus:outline-none rounded-sm px-4 py-3 text-sm text-[#F0F4F8] placeholder:text-[#64748B] transition-colors"
                      />
                      {errors.email && (
                        <p className="mt-1.5 font-mono text-[11px] text-[#F43F5E]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="inquiry-cert"
                        className="block font-mono text-[11px] tracking-[0.14em] uppercase text-[#94A3B8] mb-2"
                      >
                        Certification Level
                      </label>
                      <select
                        id="inquiry-cert"
                        value={certification}
                        onChange={(e) => setCertification(e.target.value)}
                        className="w-full bg-[#0B132B]/80 border border-white/15 focus:border-[#3A86C8] focus:outline-none rounded-sm px-4 py-3 text-sm text-[#F0F4F8] transition-colors cursor-pointer"
                      >
                        {CERTIFICATION_LEVELS.map((lvl) => (
                          <option key={lvl} value={lvl} className="bg-[#0B132B] text-[#F0F4F8]">
                            {lvl}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-expedition"
                        className="block font-mono text-[11px] tracking-[0.14em] uppercase text-[#94A3B8] mb-2"
                      >
                        Expedition Interest
                      </label>
                      <select
                        id="inquiry-expedition"
                        value={expedition}
                        onChange={(e) => setExpedition(e.target.value)}
                        className="w-full bg-[#0B132B]/80 border border-white/15 focus:border-[#3A86C8] focus:outline-none rounded-sm px-4 py-3 text-sm text-[#F0F4F8] transition-colors cursor-pointer"
                      >
                        {EXPEDITION_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0B132B] text-[#F0F4F8]">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-dates"
                      className="block font-mono text-[11px] tracking-[0.14em] uppercase text-[#94A3B8] mb-2"
                    >
                      Preferred Dates *
                    </label>
                    <input
                      id="inquiry-dates"
                      type="text"
                      value={preferredDate}
                      onChange={(e) => {
                        setPreferredDate(e.target.value);
                        if (errors.preferredDate) {
                          setErrors((p) => ({ ...p, preferredDate: '' }));
                        }
                      }}
                      placeholder="e.g. 12–15 December 2026 or flexible mid-January"
                      className="w-full bg-[#0B132B]/80 border border-white/15 focus:border-[#3A86C8] focus:outline-none rounded-sm px-4 py-3 text-sm text-[#F0F4F8] placeholder:text-[#64748B] transition-colors"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#F43F5E]">
                        {errors.preferredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-requests"
                      className="block font-mono text-[11px] tracking-[0.14em] uppercase text-[#94A3B8] mb-2"
                    >
                      Bespoke Requests &amp; Gas / Gear Notes
                    </label>
                    <textarea
                      id="inquiry-requests"
                      rows={3}
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      placeholder="Specify private marine biologist briefings, CCR Sofnolime requirements, Nauticam cinema housings, or helicopter transfers."
                      className="w-full bg-[#0B132B]/80 border border-white/15 focus:border-[#3A86C8] focus:outline-none rounded-sm px-4 py-3 text-sm text-[#F0F4F8] placeholder:text-[#64748B] transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      Zero deposit required until charter itinerary is finalized.
                    </span>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F0F4F8] bg-[#3A86C8] hover:bg-[#4995D6] border border-[#7CC4F8]/45 rounded-sm biolum-glow biolum-glow-hover transition-all duration-200 whitespace-nowrap cursor-pointer"
                    >
                      Request Concierge Callback
                      <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Horizontal Cyan Light-Flare Divider */}
      <div className="flare-divider" />

      {/* Section 7B: Clean 4-Column Luxury Footer */}
      <footer className="bg-[#070D1F] pt-16 pb-12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14 border-b border-white/[0.08]">
            {/* Col 1: Brand & Positioning */}
            <div>
              <BrandWordmark />
              <p className="mt-4 text-sm text-[#94A3B8] leading-relaxed">
                Private luxury scuba expeditions and technical reef charters across Australia&rsquo;s
                Great Barrier Reef and the remote Coral Sea.
              </p>
              <p className="mt-4 font-mono text-[11px] text-[#7CC4F8]/80">
                PADI 5-STAR EXPEDITION OPERATOR &middot; QLD MARITIME PERMIT #GBR-4410
              </p>
            </div>

            {/* Col 2: Departure Marina & Coordinates */}
            <div>
              <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[#F0F4F8] mb-4">
                Departure Marinas
              </h3>
              <ul className="space-y-3 text-sm text-[#94A3B8]">
                <li>
                  <div className="text-[#E2E8F0]">Port Douglas Base</div>
                  <div>Berth B-14, Crystalbrook Superyacht Marina, QLD 4877</div>
                  <div className="font-mono text-xs text-[#7CC4F8]/80 mt-0.5">
                    16&deg;28&prime;59&Prime;S 145&deg;27&prime;42&Prime;E
                  </div>
                </li>
                <li>
                  <div className="text-[#E2E8F0]">Cairns &amp; Yongala Dispatch</div>
                  <div>Reef Fleet Terminal, Spence St, Cairns QLD 4870</div>
                </li>
              </ul>
            </div>

            {/* Col 3: Navigation & Direct Concierge */}
            <div>
              <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[#F0F4F8] mb-4">
                Expeditions &amp; Concierge
              </h3>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <a href="#expeditions" className="hover:text-[#F0F4F8] transition-colors">
                    Signature Expeditions
                  </a>
                </li>
                <li>
                  <a href="#conditions" className="hover:text-[#F0F4F8] transition-colors">
                    Live Marine Telemetry
                  </a>
                </li>
                <li>
                  <a href="#fleet" className="hover:text-[#F0F4F8] transition-colors">
                    Fleet &amp; Safety Standards
                  </a>
                </li>
                <li>
                  <a href="#equipment" className="hover:text-[#F0F4F8] transition-colors">
                    Deep Tech &amp; Equipment
                  </a>
                </li>
                <li>
                  <a href="#logbook" className="hover:text-[#F0F4F8] transition-colors">
                    The Logbook Archive
                  </a>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-white/[0.06] font-mono text-xs text-[#CBD5E1]">
                <a
                  href="tel:+61740998420"
                  className="hover:text-[#7CC4F8] transition-colors"
                >
                  WhatsApp / Direct: +61 7 4099 8420
                </a>
              </div>
            </div>

            {/* Col 4: Minimalist Newsletter ("Dispatches from the Deep") */}
            <div>
              <h3 className="font-display text-xs uppercase tracking-[0.2em] text-[#F0F4F8] mb-4">
                Dispatches from the Deep
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Seasonal Coral Sea visibility windows, pelagic migration alerts, and private berth
                releases.
              </p>

              {newsletterSubscribed ? (
                <div className="mt-4 px-4 py-3 bg-[#3A86C8]/15 border border-[#3A86C8]/45 rounded-sm font-mono text-xs text-[#BAE6FD]">
                  Subscribed to Dispatches from the Deep.
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} noValidate className="mt-4">
                  <div className="flex items-stretch gap-2">
                    <label htmlFor="footer-newsletter" className="sr-only">
                      Email for Dispatches from the Deep
                    </label>
                    <input
                      id="footer-newsletter"
                      type="email"
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterError) setNewsletterError('');
                      }}
                      placeholder="Email address"
                      className="flex-1 min-w-0 bg-[#0B132B] border border-white/15 focus:border-[#3A86C8] focus:outline-none rounded-sm px-3.5 py-2.5 text-sm text-[#F0F4F8] placeholder:text-[#64748B]"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to Dispatches from the Deep"
                      className="px-3.5 py-2.5 bg-[#3A86C8] hover:bg-[#4995D6] text-[#F0F4F8] rounded-sm transition-colors cursor-pointer shrink-0 inline-flex items-center justify-center"
                    >
                      <Send className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                  {newsletterError && (
                    <p className="mt-1.5 font-mono text-[11px] text-[#F43F5E]">
                      {newsletterError}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>

          {/* Quiet Bottom Bar */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
            <p>&copy; {new Date().getFullYear()} Deep Dive Australia Pty Ltd. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#inquiries" className="hover:text-[#CBD5E1] transition-colors">
                Charter Terms
              </a>
              <a href="#fleet" className="hover:text-[#CBD5E1] transition-colors">
                DAN Medical Standards
              </a>
              <a href="#hero" className="hover:text-[#CBD5E1] transition-colors">
                Back to Surface
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandWordmark } from './BrandLogo';

interface NavbarProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { label: 'Expeditions', href: '#expeditions' },
  { label: 'Conditions', href: '#conditions' },
  { label: 'Fleet', href: '#fleet' },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Logbook', href: '#logbook' },
];

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0B132B]/85 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#0B132B]/30 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      {/* Strict 3-Zone Top Bar Contract */}
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#hero"
          aria-label="Deep Dive Australia Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A86C8] rounded-sm"
        >
          <BrandWordmark compact />
        </a>

        {/* Zone 2: 5 Concise Single-Line Text Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-[0.06em] text-[#CBD5E1]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#CBD5E1] hover:text-[#F0F4F8] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#3A86C8] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:text-[#F0F4F8]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (+ Mobile Menu Button on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F0F4F8] bg-[#3A86C8]/90 hover:bg-[#3A86C8] border border-[#7CC4F8]/40 rounded-sm biolum-glow biolum-glow-hover transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4F8]"
          >
            Book Expedition
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#F0F4F8] border border-white/10 rounded-sm hover:border-[#3A86C8]/60 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0B132B]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleMobileNav(link.href)}
                className="text-left py-2 text-sm tracking-[0.14em] uppercase text-[#CBD5E1] hover:text-[#F0F4F8] border-b border-white/[0.06] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="mt-2 w-full py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#F0F4F8] bg-[#3A86C8] rounded-sm biolum-glow cursor-pointer"
            >
              Book Expedition
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

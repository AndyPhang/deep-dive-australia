import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Camera, X } from 'lucide-react';
import {
  GalleryCategory,
  LOGBOOK_ENTRIES,
  LogbookEntry,
} from '../data/expeditionsData';

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Coral Walls',
  'Pelagics',
  'Wrecks',
  'Night Dives',
];

export const LogbookGallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleEntries =
    activeCategory === 'All'
      ? LOGBOOK_ENTRIES
      : LOGBOOK_ENTRIES.filter((entry) => entry.category === activeCategory);

  const activeEntry: LogbookEntry | null =
    lightboxIndex !== null && visibleEntries[lightboxIndex]
      ? visibleEntries[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleEntries.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleEntries.length) % visibleEntries.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, visibleEntries.length]);

  return (
    <section id="logbook" className="relative py-24 sm:py-32 bg-[#080F23]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header + Interactive Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#7CC4F8] uppercase mb-3">
              05. Expedition Photography Archive
            </p>
            <h2 className="font-display font-extralight uppercase tracking-[0.2em] text-3xl sm:text-4xl lg:text-[42px] text-[#F0F4F8] leading-tight [text-wrap:balance]">
              The Logbook
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter expedition photography by environment"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0B132B] border border-white/10 rounded-sm self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium tracking-[0.1em] uppercase rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#3A86C8] text-[#F0F4F8]'
                      : 'text-[#94A3B8] hover:text-[#F0F4F8]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Borderless Bento / Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 auto-rows-[260px] sm:auto-rows-[290px] gap-3">
          {visibleEntries.map((entry, idx) => {
            const spanClass =
              activeCategory === 'All' ? entry.gridSpan : 'md:col-span-1 md:row-span-1';

            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Open dive log for ${entry.title} at ${entry.site}`}
                className={`group relative overflow-hidden bg-[#121D3A] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4F8] ${spanClass}`}
              >
                {!failedImages[entry.id] ? (
                  <img
                    src={entry.image}
                    alt={entry.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [entry.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C2541] to-[#0B132B] text-[#7CC4F8]">
                    <Camera className="w-7 h-7 mb-2 opacity-65" strokeWidth={1.25} />
                    <span className="font-mono text-xs">{entry.site}</span>
                  </div>
                )}

                {/* Subtle permanent bottom vignette + Hover Full Dive Log Stamp */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/90 via-[#0B132B]/25 to-transparent opacity-70 group-hover:opacity-95 transition-opacity duration-300" />

                {/* Hover Dive Log Monospace Stamp */}
                <div className="absolute inset-0 p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#CBD5E1] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                    <span className="uppercase text-[#7CC4F8]">{entry.category}</span>
                    <span>{entry.date}</span>
                  </div>

                  <div>
                    <h3 className="font-display font-light uppercase tracking-[0.16em] text-base sm:text-lg text-[#F0F4F8]">
                      {entry.title}
                    </h3>
                    <div className="mt-1.5 font-mono text-[11px] text-[#CBD5E1] flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span>{entry.site}</span>
                      <span aria-hidden="true" className="text-[#3A86C8]">
                        &middot;
                      </span>
                      <span>{entry.depth}</span>
                      <span aria-hidden="true" className="text-[#3A86C8]">
                        &middot;
                      </span>
                      <span>{entry.temp}</span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-[#7CC4F8] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      Sighting: {entry.sighting}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Dark Lightbox with Keyboard Navigation */}
      {activeEntry && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dive Log Lightbox: ${activeEntry.title}`}
          className="fixed inset-0 z-50 bg-[#050914]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Lightbox Header */}
          <div className="flex items-center justify-between max-w-6xl w-full mx-auto">
            <div className="font-mono text-xs tracking-[0.16em] text-[#94A3B8]">
              LOG ENTRY {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
              {String(visibleEntries.length).padStart(2, '0')} &middot; {activeEntry.date}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="w-10 h-10 inline-flex items-center justify-center bg-[#1C2541]/70 hover:bg-[#3A86C8] border border-white/15 rounded-sm text-[#F0F4F8] cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Center Photo & Prev/Next Controls */}
          <div className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto my-4 min-h-0">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + visibleEntries.length) % visibleEntries.length
                )
              }
              aria-label="Previous dive log photograph"
              className="absolute left-0 sm:left-2 z-10 w-11 h-11 inline-flex items-center justify-center bg-[#0B132B]/80 hover:bg-[#3A86C8] border border-white/15 rounded-sm text-[#F0F4F8] cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <div className="max-h-[62vh] max-w-4xl mx-12 sm:mx-16 overflow-hidden rounded-sm border border-white/10 bg-[#0B132B]">
              <img
                src={activeEntry.image}
                alt={activeEntry.imageAlt}
                referrerPolicy="no-referrer"
                className="max-h-[62vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % visibleEntries.length)
              }
              aria-label="Next dive log photograph"
              className="absolute right-0 sm:right-2 z-10 w-11 h-11 inline-flex items-center justify-center bg-[#0B132B]/80 hover:bg-[#3A86C8] border border-white/15 rounded-sm text-[#F0F4F8] cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Bottom Full Dive Log Notes */}
          <div className="max-w-4xl w-full mx-auto glass-surface rounded-sm p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="font-display font-light uppercase tracking-[0.18em] text-lg sm:text-xl text-[#F0F4F8]">
                {activeEntry.title}
              </h3>
              <span className="font-mono text-xs text-[#7CC4F8]">
                {activeEntry.site} &middot; {activeEntry.depth} &middot; {activeEntry.temp} &middot; Vis {activeEntry.visibility}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[#CBD5E1] leading-relaxed">
              {activeEntry.notes}
            </p>
            <div className="mt-3 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#94A3B8]">
              <span>SIGHTING: {activeEntry.sighting}</span>
              <span>OPTICS: {activeEntry.cameraRig}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

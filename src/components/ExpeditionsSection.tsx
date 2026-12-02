import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Compass, X } from 'lucide-react';
import { EXPEDITIONS, Expedition } from '../data/expeditionsData';

interface ExpeditionsSectionProps {
  onReserveExpedition: (expeditionTitle: string) => void;
}

const DiveProfileChart: React.FC<{ expedition: Expedition }> = ({ expedition }) => {
  const maxTime = Math.max(...expedition.diveProfile.map((p) => p.minute));
  const maxDepth = Math.max(...expedition.diveProfile.map((p) => p.depth), 40);
  const width = 420;
  const height = 148;
  const padX = 28;
  const padY = 18;

  const points = expedition.diveProfile.map((pt) => {
    const x = padX + (pt.minute / maxTime) * (width - padX * 2);
    const y = padY + (pt.depth / maxDepth) * (height - padY * 2);
    return { x, y, ...pt };
  });

  const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${padY} L ${points[0].x.toFixed(1)} ${padY} Z`;

  return (
    <div className="glass-surface rounded-sm p-4">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] mb-2">
        <span>DEPTH PROFILE (METERS / MIN)</span>
        <span className="text-[#7CC4F8]">MAX {expedition.maxDepth}</span>
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-36 overflow-visible"
        role="img"
        aria-label={`Dive depth profile chart for ${expedition.title}`}
      >
        <defs>
          <linearGradient id={`depthGrad-${expedition.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3A86C8" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#3A86C8" stopOpacity="0.34" />
          </linearGradient>
        </defs>

        {/* Horizontal depth gridlines */}
        {[0, 10, 20, 30, 40].map((d) => {
          const y = padY + (d / maxDepth) * (height - padY * 2);
          return (
            <g key={d}>
              <line
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke="rgba(255,255,255,0.07)"
                strokeDasharray="3 4"
              />
              <text
                x={0}
                y={y + 3}
                fill="#64748B"
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
              >
                {d}m
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaPath} fill={`url(#depthGrad-${expedition.id})`} />
        {/* Profile curve */}
        <path
          d={linePath}
          fill="none"
          stroke="#3A86C8"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Key depth nodes */}
        {points.map((pt, i) => (
          <circle
            key={i}
            cx={pt.x}
            cy={pt.y}
            r={i === 2 ? 3.5 : 2.2}
            fill={i === 2 ? '#7CC4F8' : '#0B132B'}
            stroke="#3A86C8"
            strokeWidth="1.5"
          />
        ))}
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[10px] text-[#64748B] px-6">
        <span>0 MIN</span>
        <span>SAFETY STOP 5M</span>
        <span>{maxTime} MIN</span>
      </div>
    </div>
  );
};

export const ExpeditionsSection: React.FC<ExpeditionsSectionProps> = ({
  onReserveExpedition,
}) => {
  const [selectedExpedition, setSelectedExpedition] = useState<Expedition | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedExpedition) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedExpedition(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedExpedition]);

  return (
    <section id="expeditions" className="relative py-24 sm:py-32 bg-[#0B132B]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#7CC4F8] uppercase mb-3">
              01. Signature Marine Expeditions
            </p>
            <h2 className="font-display font-extralight uppercase tracking-[0.2em] text-3xl sm:text-4xl lg:text-[42px] text-[#F0F4F8] leading-tight [text-wrap:balance]">
              Featured Expeditions
            </h2>
          </div>
          <p className="max-w-lg text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
            Small-group immersions engineered for experienced divers and private charters across the
            Outer Great Barrier Reef, Coral Sea seamounts, and the SS Yongala sanctuary.
          </p>
        </div>

        <div className="flare-line-subtle mb-14" />

        {/* Asymmetric 2x2 Luxury Editorial Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {EXPEDITIONS.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setSelectedExpedition(exp)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedExpedition(exp);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View full dive profile and itinerary for ${exp.title}`}
              className="group relative flex flex-col overflow-hidden rounded-sm bg-[#1C2541]/35 border border-white/[0.09] hover:border-[#3A86C8]/75 transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4F8] hover:shadow-[0_0_32px_rgba(58,134,200,0.22)]"
            >
              {/* Photography Viewport */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121D3A]">
                {!failedImages[exp.id] ? (
                  <img
                    src={exp.image}
                    alt={exp.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setFailedImages((prev) => ({ ...prev, [exp.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C2541] to-[#0B132B] text-[#7CC4F8]">
                    <Compass className="w-8 h-8 mb-2 opacity-70" strokeWidth={1.25} />
                    <span className="font-display text-xs tracking-[0.2em] uppercase">{exp.title}</span>
                  </div>
                )}

                {/* Measured Scrim for Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/45 to-transparent" />

                {/* Top quiet region caption */}
                <div className="absolute top-5 left-6 right-6 flex items-center justify-between text-[11px] font-mono tracking-[0.14em] text-[#E2E8F0]/90">
                  <span className="uppercase">{exp.region}</span>
                  <span>{exp.duration}</span>
                </div>

                {/* Bottom Overlay Title + Pricing */}
                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="font-display font-light uppercase tracking-[0.16em] text-xl sm:text-2xl text-[#F0F4F8] leading-snug">
                    {exp.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#CBD5E1] line-clamp-2">{exp.tagline}</p>
                </div>
              </div>

              {/* Technical Telemetry Baseline & Revealed Action */}
              <div className="p-6 flex flex-col gap-5 flex-1 justify-between bg-[#0E1833]/80">
                {/* Clean unboxed monospace telemetry with separators */}
                <div className="grid grid-cols-3 gap-4 border-b border-white/[0.08] pb-4 font-mono">
                  <div>
                    <div className="text-[10px] tracking-[0.14em] text-[#94A3B8] uppercase">Max Depth</div>
                    <div className="mt-1 text-sm text-[#F0F4F8]">{exp.maxDepth}</div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.14em] text-[#94A3B8] uppercase">Certification</div>
                    <div className="mt-1 text-sm text-[#F0F4F8]">{exp.certification}</div>
                  </div>
                  <div>
                    <div className="text-[10px] tracking-[0.14em] text-[#94A3B8] uppercase">Capacity</div>
                    <div className="mt-1 text-sm text-[#F0F4F8]">{exp.maxGuests}</div>
                  </div>
                </div>

                {/* Price + Interactive Profile Link */}
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-lg text-[#F0F4F8]">
                      ${exp.priceAud.toLocaleString('en-AU')}
                    </span>
                    <span className="ml-1.5 font-mono text-[11px] text-[#94A3B8]">AUD / DIVER</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#7CC4F8] group-hover:text-[#F0F4F8] transition-colors whitespace-nowrap">
                    Inspect Dive Profile
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Sleek Slide-Over Dive Profile & Itinerary Drawer */}
      {selectedExpedition && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-expedition-title"
        >
          {/* Backdrop */}
          <div
            onClick={() => setSelectedExpedition(null)}
            className="fixed inset-0 bg-[#050914]/80 backdrop-blur-sm transition-opacity"
          />

          {/* Slide-Over Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl h-full overflow-y-auto bg-[#0B132B] border-l border-white/10 shadow-2xl flex flex-col"
          >
            {/* Drawer Hero Banner */}
            <div className="relative h-60 shrink-0 overflow-hidden bg-[#1C2541]">
              <img
                src={selectedExpedition.image}
                alt={selectedExpedition.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B] via-[#0B132B]/50 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedExpedition(null)}
                aria-label="Close expedition details"
                className="absolute top-5 right-5 w-10 h-10 inline-flex items-center justify-center bg-[#0B132B]/75 hover:bg-[#1C2541] border border-white/15 rounded-sm text-[#F0F4F8] cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>

              <div className="absolute bottom-5 left-6 right-6">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#7CC4F8] uppercase">
                  {selectedExpedition.region} &middot; {selectedExpedition.vessel}
                </p>
                <h3
                  id="drawer-expedition-title"
                  className="mt-1 font-display font-light uppercase tracking-[0.18em] text-2xl text-[#F0F4F8]"
                >
                  {selectedExpedition.title}
                </h3>
              </div>
            </div>

            {/* Drawer Body */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col gap-7">
              <p className="text-sm sm:text-[15px] text-[#CBD5E1] leading-relaxed">
                {selectedExpedition.description}
              </p>

              {/* Key Telemetry Summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10 font-mono">
                <div>
                  <div className="text-[10px] text-[#94A3B8] uppercase">Max Depth</div>
                  <div className="mt-1 text-sm text-[#F0F4F8]">{selectedExpedition.maxDepth}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#94A3B8] uppercase">Water Temp</div>
                  <div className="mt-1 text-sm text-[#F0F4F8]">{selectedExpedition.waterTemp}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#94A3B8] uppercase">Visibility</div>
                  <div className="mt-1 text-sm text-[#F0F4F8]">{selectedExpedition.visibility}</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#94A3B8] uppercase">Requirement</div>
                  <div className="mt-1 text-sm text-[#F0F4F8]">{selectedExpedition.certification}</div>
                </div>
              </div>

              {/* SVG Bathymetric Dive Profile */}
              <DiveProfileChart expedition={selectedExpedition} />

              {/* Expedition Itinerary */}
              <div>
                <h4 className="font-display font-normal uppercase tracking-[0.2em] text-xs text-[#7CC4F8] mb-4">
                  Expedition Schedule
                </h4>
                <div className="space-y-4">
                  {selectedExpedition.itinerary.map((step) => (
                    <div
                      key={step.time}
                      className="pb-4 border-b border-white/[0.07] last:border-b-0 last:pb-0"
                    >
                      <div className="font-mono text-xs text-[#7CC4F8]">{step.time}</div>
                      <div className="mt-1 text-sm font-medium text-[#F0F4F8]">{step.title}</div>
                      <p className="mt-1 text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included Protocol Highlights */}
              <div>
                <h4 className="font-display font-normal uppercase tracking-[0.2em] text-xs text-[#7CC4F8] mb-3">
                  Charter Inclusions
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-[#CBD5E1]">
                  {selectedExpedition.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-[1px] bg-[#3A86C8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sticky Drawer Footer CTA */}
            <div className="sticky bottom-0 p-6 bg-[#0B132B]/95 backdrop-blur-md border-t border-white/10 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-lg text-[#F0F4F8]">
                  ${selectedExpedition.priceAud.toLocaleString('en-AU')} AUD
                </div>
                <div className="font-mono text-[11px] text-[#94A3B8]">
                  {selectedExpedition.duration} &middot; {selectedExpedition.maxGuests}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedExpedition.title;
                  setSelectedExpedition(null);
                  onReserveExpedition(title);
                }}
                className="px-6 py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#F0F4F8] bg-[#3A86C8] hover:bg-[#4995D6] border border-[#7CC4F8]/40 rounded-sm biolum-glow transition-all cursor-pointer whitespace-nowrap"
              >
                Reserve Berth
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

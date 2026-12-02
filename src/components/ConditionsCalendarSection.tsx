import React, { useEffect, useState } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import {
  DIVE_DEPARTURES,
  DepartureCategory,
  DiveDeparture,
  MARINE_CONDITIONS,
} from '../data/expeditionsData';

interface ConditionsCalendarSectionProps {
  onHoldSpot: (departure: DiveDeparture) => void;
}

const CALENDAR_FILTERS: Array<'All' | DepartureCategory> = [
  'All',
  'Reef',
  'Wreck',
  'Night',
  'Tech',
];

function formatAestTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-AU', {
      timeZone: 'Australia/Brisbane',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return date.toTimeString().slice(0, 8);
  }
}

export const ConditionsCalendarSection: React.FC<ConditionsCalendarSectionProps> = ({
  onHoldSpot,
}) => {
  const [selectedSiteId, setSelectedSiteId] = useState<string>(MARINE_CONDITIONS[0].id);
  const [activeFilter, setActiveFilter] = useState<'All' | DepartureCategory>('All');
  const [aestClock, setAestClock] = useState<string>(() => formatAestTime(new Date()));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setAestClock(formatAestTime(new Date()));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const currentSite =
    MARINE_CONDITIONS.find((s) => s.id === selectedSiteId) ?? MARINE_CONDITIONS[0];

  const filteredDepartures =
    activeFilter === 'All'
      ? DIVE_DEPARTURES
      : DIVE_DEPARTURES.filter((dep) => dep.category === activeFilter);

  const isAdvisory = currentSite.status === 'Advisory';

  return (
    <section id="conditions" className="relative py-24 sm:py-32 bg-[#0B132B]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#7CC4F8] uppercase mb-3">
              02. Live Oceanography &amp; Schedule
            </p>
            <h2 className="font-display font-extralight uppercase tracking-[0.2em] text-3xl sm:text-4xl lg:text-[42px] text-[#F0F4F8] leading-tight [text-wrap:balance]">
              Conditions &amp; Dive Calendar
            </h2>
          </div>
          <p className="max-w-lg text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
            Direct buoy telemetry across our primary moorings paired with real-time berth
            availability aboard MV Abyssal and MV Pelagic.
          </p>
        </div>

        <div className="flare-line-subtle mb-12" />

        {/* Split Two-Column Glassmorphic Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Column: Live Marine Telemetry */}
          <div className="lg:col-span-5 glass-surface rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Live Telemetry Header + Status + AEST Clock */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`relative flex h-2.5 w-2.5 shrink-0`}
                    aria-hidden="true"
                  >
                    <span
                      className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        isAdvisory ? 'bg-[#D62246]' : 'bg-[#3A86C8]'
                      }`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                        isAdvisory ? 'bg-[#D62246]' : 'bg-[#3A86C8]'
                      }`}
                    />
                  </span>
                  <span className="font-mono text-xs tracking-[0.14em] uppercase text-[#F0F4F8]">
                    Live Buoy &middot;{' '}
                    <span className={isAdvisory ? 'text-[#F43F5E]' : 'text-[#7CC4F8]'}>
                      {currentSite.status}
                    </span>
                  </span>
                </div>

                <span className="font-mono text-xs text-[#94A3B8]">
                  {aestClock} AEST
                </span>
              </div>

              {/* Site Selector Dropdown */}
              <div className="mt-6">
                <label
                  htmlFor="marine-site-selector"
                  className="block font-mono text-[11px] tracking-[0.16em] uppercase text-[#94A3B8] mb-2"
                >
                  Select Mooring Station
                </label>
                <div className="relative">
                  <select
                    id="marine-site-selector"
                    value={selectedSiteId}
                    onChange={(e) => setSelectedSiteId(e.target.value)}
                    className="w-full appearance-none bg-[#0B132B]/85 border border-white/15 hover:border-[#3A86C8]/60 focus:border-[#3A86C8] focus:outline-none rounded-sm px-4 py-3 pr-10 text-sm text-[#F0F4F8] font-medium transition-colors cursor-pointer"
                  >
                    {MARINE_CONDITIONS.map((site) => (
                      <option key={site.id} value={site.id} className="bg-[#0B132B] text-[#F0F4F8]">
                        {site.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7CC4F8]"
                    strokeWidth={1.5}
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono text-[#7CC4F8]/90">{currentSite.coordinates}</span>
                  <span className="text-[#94A3B8]">{currentSite.statusNote}</span>
                </div>
              </div>

              {/* Clean Hairline Monospace Metric Grid (No nested cards-within-cards) */}
              <div className="mt-7 grid grid-cols-2 border-t border-white/[0.08]">
                <div className="py-5 pr-4 border-b border-r border-white/[0.08]">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#94A3B8]">
                    Visibility
                  </div>
                  <div className="mt-1.5 font-mono text-2xl text-[#F0F4F8]">
                    {currentSite.visibility}
                  </div>
                </div>

                <div className="py-5 pl-5 border-b border-white/[0.08]">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#94A3B8]">
                    Water Temp
                  </div>
                  <div className="mt-1.5 font-mono text-2xl text-[#F0F4F8]">
                    {currentSite.waterTemp}
                  </div>
                </div>

                <div className="py-5 pr-4 border-b border-r border-white/[0.08]">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#94A3B8]">
                    Swell
                  </div>
                  <div className="mt-1.5 font-mono text-lg text-[#F0F4F8]">
                    {currentSite.swell}
                  </div>
                </div>

                <div className="py-5 pl-5 border-b border-white/[0.08]">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#94A3B8]">
                    Current
                  </div>
                  <div className="mt-1.5 font-mono text-lg text-[#F0F4F8]">
                    {currentSite.current}
                  </div>
                </div>

                <div className="py-5 pr-4 border-r border-white/[0.08]">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#94A3B8]">
                    Next High Tide
                  </div>
                  <div className="mt-1.5 font-mono text-sm sm:text-base text-[#F0F4F8]">
                    {currentSite.nextHighTide}
                  </div>
                </div>

                <div className="py-5 pl-5">
                  <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#94A3B8]">
                    Wind / Pressure
                  </div>
                  <div className="mt-1.5 font-mono text-sm sm:text-base text-[#F0F4F8]">
                    {currentSite.wind} &middot; {currentSite.barometer}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
              <span>SOURCE: QLD COASTAL MOORING TELEMETRY</span>
              <span className="text-[#7CC4F8]">UPDATED LIVE</span>
            </div>
          </div>

          {/* Right Column: Interactive Dive Calendar */}
          <div className="lg:col-span-7 glass-surface rounded-sm p-6 sm:p-8 flex flex-col">
            {/* Header & Category Filter Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div>
                <h3 className="font-display font-light uppercase tracking-[0.2em] text-lg text-[#F0F4F8]">
                  Upcoming Departures
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  December 2026 &middot; Port Douglas &amp; Townsville Moorings
                </p>
              </div>

              {/* Segmented Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter departures by dive type"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#0B132B]/75 border border-white/[0.08] rounded-sm"
              >
                {CALENDAR_FILTERS.map((cat) => {
                  const isActive = activeFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(cat)}
                      className={`px-3 py-1.5 text-xs font-medium tracking-[0.08em] uppercase rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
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

            {/* Departure Rows */}
            <div className="flex-1 divide-y divide-white/[0.08]">
              {filteredDepartures.length === 0 ? (
                <div className="py-12 text-center text-sm text-[#94A3B8]">
                  No scheduled departures in this category for the current tide window.
                </div>
              ) : (
                filteredDepartures.map((dep) => {
                  const isLowBerths = dep.remainingBerths <= 2;
                  return (
                    <div
                      key={dep.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#94A3B8]">
                          <span className="text-[#F0F4F8]">{dep.date}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="text-[#7CC4F8]">{dep.vessel}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="uppercase">{dep.category}</span>
                        </div>
                        <div className="mt-1 text-base font-medium text-[#F0F4F8] truncate">
                          {dep.site}
                        </div>
                        <div className="mt-1 flex items-center gap-3 text-xs font-mono">
                          <span
                            className={
                              isLowBerths ? 'text-[#F43F5E] font-medium' : 'text-[#94A3B8]'
                            }
                          >
                            {isLowBerths
                              ? `Limited: ${dep.remainingBerths} ${
                                  dep.remainingBerths === 1 ? 'spot' : 'spots'
                                } left`
                              : `${dep.remainingBerths} of ${dep.totalBerths} berths available`}
                          </span>
                          <span aria-hidden="true" className="text-white/20">
                            /
                          </span>
                          <span className="text-[#CBD5E1]">
                            ${dep.priceAud.toLocaleString('en-AU')} AUD
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onHoldSpot(dep)}
                        className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase rounded-sm border transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                          isLowBerths
                            ? 'bg-[#D62246]/15 hover:bg-[#D62246] text-[#F0F4F8] border-[#D62246]/60'
                            : 'bg-[#1C2541]/70 hover:bg-[#3A86C8] text-[#F0F4F8] border-white/15 hover:border-[#7CC4F8]/50'
                        }`}
                      >
                        Hold Spot
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Anchor } from 'lucide-react';
import {
  CREW_MEMBERS,
  FLEET_VESSELS,
  SAFETY_STANDARDS,
} from '../data/expeditionsData';

export const SafetyFleetSection: React.FC = () => {
  const [activeVesselId, setActiveVesselId] = useState<string>(FLEET_VESSELS[0].id);
  const [failedVesselImg, setFailedVesselImg] = useState<Record<string, boolean>>({});

  const activeVessel =
    FLEET_VESSELS.find((v) => v.id === activeVesselId) ?? FLEET_VESSELS[0];

  return (
    <section id="fleet" className="relative py-24 sm:py-32 bg-[#080F23]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#7CC4F8] uppercase mb-3">
              03. Operational Rigor &amp; Marine Architecture
            </p>
            <h2 className="font-display font-extralight uppercase tracking-[0.2em] text-3xl sm:text-4xl lg:text-[42px] text-[#F0F4F8] leading-tight [text-wrap:balance]">
              Safety, Crew &amp; Fleet
            </h2>
          </div>
          <p className="max-w-lg text-sm sm:text-[15px] text-[#94A3B8] leading-relaxed">
            Commercial offshore diving protocols fused with private-yacht hospitality—staffed by
            seasoned Coral Sea captains, technical instructors, and resident marine scientists.
          </p>
        </div>

        {/* Part A: Safety & Standards Stat Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-white/10 mb-16">
          {SAFETY_STANDARDS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-7 sm:px-6 ${
                idx < SAFETY_STANDARDS.length - 1
                  ? 'border-b sm:border-b-0 lg:border-r border-white/[0.08]'
                  : ''
              } ${idx === 0 ? 'sm:pl-0' : ''}`}
            >
              <div className="font-mono text-2xl sm:text-[26px] text-[#7CC4F8]">
                {item.metric}
              </div>
              <div className="mt-2 font-display text-xs uppercase tracking-[0.18em] text-[#F0F4F8]">
                {item.label}
              </div>
              <p className="mt-1.5 text-xs text-[#94A3B8] leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Crew Spotlight Cards */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display font-light uppercase tracking-[0.22em] text-sm text-[#CBD5E1]">
              Expedition Leadership
            </h3>
            <span className="font-mono text-xs text-[#94A3B8]">
              14,450+ Combined Logged Coral Sea Dives
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CREW_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="group glass-surface rounded-sm p-6 hover:border-[#3A86C8]/65 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* High-contrast monochrome architectural diver portrait that transitions to oceanic color on hover */}
                  <div className="flex items-center gap-4 pb-5 border-b border-white/[0.08]">
                    <div className="relative w-16 h-16 rounded-sm overflow-hidden bg-[#0B132B] border border-white/15 shrink-0 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300">
                      <div
                        className="absolute inset-0 opacity-35 group-hover:opacity-75 transition-opacity duration-300"
                        style={{
                          background: `radial-gradient(circle at 30% 25%, ${member.accentHue}, rgba(11,19,43,0.95) 75%)`,
                        }}
                      />
                      {/* Subtle depth reticle SVG */}
                      <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        className="absolute inset-0 w-full h-full opacity-35"
                        aria-hidden="true"
                      >
                        <circle cx="32" cy="32" r="24" stroke="#7CC4F8" strokeWidth="0.75" strokeDasharray="2 3" />
                        <line x1="32" y1="4" x2="32" y2="12" stroke="#7CC4F8" strokeWidth="0.75" />
                        <line x1="32" y1="52" x2="32" y2="60" stroke="#7CC4F8" strokeWidth="0.75" />
                      </svg>
                      <span className="relative font-display font-light text-lg tracking-[0.16em] text-[#F0F4F8]">
                        {member.initials}
                      </span>
                    </div>

                    <div className="min-w-0">
                      <h4 className="font-display font-normal text-base tracking-[0.08em] text-[#F0F4F8] truncate">
                        {member.name}
                      </h4>
                      <p className="text-xs text-[#7CC4F8] mt-0.5">{member.role}</p>
                      <p className="font-mono text-[11px] text-[#94A3B8] mt-1">
                        {member.loggedDives} &middot; {member.depthBadge}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-[#CBD5E1] leading-relaxed">{member.bio}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.07] font-mono text-[11px] text-[#94A3B8] space-y-1">
                  <div className="text-[#E2E8F0]">{member.certifications}</div>
                  <div>{member.specialty}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part B: Interactive Fleet Breakdown */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
            <div>
              <h3 className="font-display font-extralight uppercase tracking-[0.22em] text-2xl sm:text-3xl text-[#F0F4F8]">
                The Expedition Fleet
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Purpose-built Queensland vessels tailored for multi-day atoll crossings and rapid
                outer-shelf access.
              </p>
            </div>

            {/* Vessel Tab Toggle */}
            <div
              role="tablist"
              aria-label="Select Fleet Vessel"
              className="inline-flex items-center gap-1 p-1 bg-[#0B132B] border border-white/10 rounded-sm self-start sm:self-auto"
            >
              {FLEET_VESSELS.map((vessel) => {
                const isSelected = vessel.id === activeVessel.id;
                return (
                  <button
                    key={vessel.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveVesselId(vessel.id)}
                    className={`px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#3A86C8] text-[#F0F4F8] biolum-glow'
                        : 'text-[#94A3B8] hover:text-[#F0F4F8]'
                    }`}
                  >
                    {vessel.name}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={activeVessel.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-surface rounded-sm overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Vessel Hero Shot */}
              <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[460px] bg-[#0B132B] overflow-hidden">
                {!failedVesselImg[activeVessel.id] ? (
                  <img
                    src={activeVessel.image}
                    alt={activeVessel.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedVesselImg((prev) => ({ ...prev, [activeVessel.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1C2541] to-[#0B132B] text-[#7CC4F8]">
                    <Anchor className="w-9 h-9 mb-2 opacity-70" strokeWidth={1.25} />
                    <span className="font-display text-xs tracking-[0.2em] uppercase">
                      {activeVessel.name}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-[#0B132B]/90 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-mono text-xs tracking-[0.16em] uppercase text-[#7CC4F8]">
                    {activeVessel.classification}
                  </p>
                  <h4 className="mt-1 font-display font-light uppercase tracking-[0.22em] text-2xl sm:text-3xl text-[#F0F4F8]">
                    {activeVessel.name}
                  </h4>
                </div>
              </div>

              {/* Technical Specs & Onboard Luxury Amenities */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#0E1833]/80">
                <div>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">
                    {activeVessel.summary}
                  </p>

                  {/* Monospace Vessel Specs */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 py-5 border-y border-white/10 font-mono">
                    {activeVessel.specs.map((spec) => (
                      <div key={spec.label}>
                        <div className="text-[10px] tracking-[0.14em] uppercase text-[#94A3B8]">
                          {spec.label}
                        </div>
                        <div className="mt-1 text-xs sm:text-[13px] text-[#F0F4F8]">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Onboard Hospitality Amenities */}
                  <div className="mt-6">
                    <div className="font-display text-xs uppercase tracking-[0.2em] text-[#7CC4F8] mb-3.5">
                      Onboard Hospitality &amp; Systems
                    </div>
                    <ul className="grid grid-cols-1 gap-2 text-xs sm:text-sm text-[#CBD5E1]">
                      {activeVessel.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-[1px] bg-[#3A86C8] shrink-0" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

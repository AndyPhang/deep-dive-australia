import React, { useState } from 'react';
import { motion } from 'motion/react';
import { EQUIPMENT_ITEMS, EquipmentItem } from '../data/expeditionsData';

const EquipmentCard: React.FC<{ item: EquipmentItem }> = ({ item }) => {
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursorPos(null)}
      className="relative group rounded-sm p-[1px] bg-white/[0.08] overflow-hidden transition-colors duration-200"
      style={
        cursorPos
          ? {
              background: `radial-gradient(280px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(58, 134, 200, 0.7), rgba(255, 255, 255, 0.08) 65%)`,
            }
          : undefined
      }
    >
      <div className="h-full rounded-[3px] bg-[#131D38]/95 backdrop-blur-md p-6 sm:p-7 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#7CC4F8]">
              {item.brand}
            </span>
            <span
              className={`font-mono text-xs whitespace-nowrap ${
                item.includedInCharter ? 'text-[#7CC4F8]' : 'text-[#CBD5E1]'
              }`}
            >
              {item.rateLabel}
            </span>
          </div>

          <h3 className="mt-2.5 font-display font-light uppercase tracking-[0.14em] text-lg sm:text-xl text-[#F0F4F8]">
            {item.name}
          </h3>

          <p className="mt-3 text-sm text-[#94A3B8] leading-relaxed">{item.description}</p>
        </div>

        {/* Clean unboxed monospace technical spec line (zero pill clutter) */}
        <div className="pt-4 border-t border-white/[0.08] font-mono text-[11px] text-[#CBD5E1] flex flex-wrap items-center gap-x-2.5 gap-y-1">
          {item.specs.map((spec, idx) => (
            <React.Fragment key={spec}>
              <span>{spec}</span>
              {idx < item.specs.length - 1 && (
                <span aria-hidden="true" className="text-[#3A86C8]/70">
                  &middot;
                </span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

export const EquipmentSection: React.FC = () => {
  const [kitMode, setKitMode] = useState<'recreational' | 'technical'>('recreational');

  const items = EQUIPMENT_ITEMS.filter((item) => item.category === kitMode);

  return (
    <section id="equipment" className="relative py-24 sm:py-32 bg-[#0B132B]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Header & Category Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs tracking-[0.22em] text-[#7CC4F8] uppercase mb-3">
              04. Deep Tech &amp; Expedition Locker
            </p>
            <h2 className="font-display font-extralight uppercase tracking-[0.2em] text-3xl sm:text-4xl lg:text-[42px] text-[#F0F4F8] leading-tight [text-wrap:balance]">
              Dive Systems &amp; Gas Logistics
            </h2>
          </div>

          {/* Segmented Mode Toggle */}
          <div
            role="tablist"
            aria-label="Select equipment configuration tier"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#1C2541]/55 border border-white/10 rounded-sm self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={kitMode === 'recreational'}
              onClick={() => setKitMode('recreational')}
              className={`px-4 sm:px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                kitMode === 'recreational'
                  ? 'bg-[#3A86C8] text-[#F0F4F8] biolum-glow'
                  : 'text-[#94A3B8] hover:text-[#F0F4F8]'
              }`}
            >
              Recreational Luxury Kit
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={kitMode === 'technical'}
              onClick={() => setKitMode('technical')}
              className={`px-4 sm:px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase rounded-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                kitMode === 'technical'
                  ? 'bg-[#3A86C8] text-[#F0F4F8] biolum-glow'
                  : 'text-[#94A3B8] hover:text-[#F0F4F8]'
              }`}
            >
              Technical &amp; Rebreather Support
            </button>
          </div>
        </div>

        <div className="flare-line-subtle mb-12" />

        {/* Curated Equipment Grid */}
        <motion.div
          key={kitMode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {items.map((item) => (
            <EquipmentCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

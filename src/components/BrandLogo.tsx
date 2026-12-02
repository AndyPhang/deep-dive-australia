import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
}

/**
 * Minimalist single-line wordmark for the Top Bar Contract & Footer.
 * Features the subtle diver silhouette motif from the Deep Dive Australia brand reference.
 */
export const BrandWordmark: React.FC<BrandLogoProps> = ({ compact = false }) => {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width={compact ? 24 : 28}
        height={compact ? 18 : 20}
        viewBox="0 0 42 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Minimalist scuba diver silhouette diving diagonally */}
        <path
          d="M4.5 5.2C6.8 6.4 9.5 8.5 11.4 10.6L16.8 14.3L23.5 15.8C25.3 16.2 26.8 17.5 27.6 19.1L31.4 22.8C31.9 23.3 31.3 24.1 30.6 23.8L25.4 20.6L19.1 19.4L13.1 15.4L8.6 11.9L2.5 8.2C1.9 7.8 2.4 6.9 3.1 7.1L7.8 9.2L4.1 5.9C3.6 5.5 4.0 4.9 4.5 5.2Z"
          fill="#F0F4F8"
        />
        {/* Scuba tank */}
        <rect
          x="15.8"
          y="9.2"
          width="7.8"
          height="2.7"
          rx="1.3"
          transform="rotate(20 15.8 9.2)"
          fill="#3A86C8"
        />
        {/* Diver head */}
        <circle cx="27.8" cy="17.8" r="2.2" fill="#F0F4F8" />
        {/* Rising air bubbles */}
        <circle cx="29.4" cy="11.4" r="1.15" fill="#7CC4F8" fillOpacity="0.85" />
        <circle cx="31.5" cy="8.1" r="0.85" fill="#7CC4F8" fillOpacity="0.6" />
        <circle cx="28.3" cy="6.2" r="0.65" fill="#3A86C8" fillOpacity="0.5" />
        {/* Subtle Southern Cross accent stars */}
        <circle cx="37.2" cy="6.5" r="0.9" fill="#F0F4F8" fillOpacity="0.8" />
        <circle cx="39.5" cy="11.5" r="0.7" fill="#F0F4F8" fillOpacity="0.65" />
        <circle cx="35.1" cy="12.2" r="0.7" fill="#F0F4F8" fillOpacity="0.65" />
        <circle cx="37.5" cy="18.2" r="0.95" fill="#7CC4F8" fillOpacity="0.85" />
      </svg>
      <span className="font-display text-sm sm:text-[15px] font-light tracking-[0.26em] text-[#F0F4F8] uppercase">
        Deep Dive <span className="text-[#7CC4F8]/90">Australia</span>
      </span>
    </span>
  );
};

/**
 * Hero centerpiece typographic lockup honoring the Deep Dive Australia brand reference:
 * Ultra-thin glowing DEEP with cyan horizontal light-flare, DIVE with integrated scuba diver
 * silhouette + bubbles + subtle Southern Cross constellation, and tracked AUSTRALIA beneath.
 */
export const HeroBrandLockup: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Main DEEP headline with horizontal cyan light-flare */}
      <div className="relative flex flex-col items-center">
        {/* Horizontal bioluminescent light flare cutting softly behind DEEP */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] max-w-[680px] h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, rgba(58,134,200,0) 0%, rgba(58,134,200,0.45) 28%, rgba(186,232,255,0.92) 50%, rgba(58,134,200,0.45) 72%, rgba(58,134,200,0) 100%)',
            boxShadow: '0 0 28px 3px rgba(58, 134, 200, 0.55)',
          }}
        />
        {/* Secondary soft bloom core */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 rounded-full blur-2xl bg-[#3A86C8]/30"
        />

        <h1 className="relative font-display font-extralight uppercase text-[#F0F4F8] leading-none tracking-[0.26em] sm:tracking-[0.32em] text-[clamp(3.1rem,8.5vw,6.2rem)] pl-[0.26em] sm:pl-[0.32em] drop-shadow-[0_0_24px_rgba(58,134,200,0.4)]">
          DEEP
        </h1>
      </div>

      {/* DIVE row with minimalist diver silhouette + Southern Cross stars */}
      <div className="relative mt-1 sm:mt-2 flex items-center justify-center">
        {/* Minimalist scuba diver silhouette gliding toward the D */}
        <svg
          viewBox="0 0 92 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-12 sm:w-16 md:w-20 h-auto -mr-2 sm:-mr-3 mt-1 shrink-0 drop-shadow-[0_0_12px_rgba(58,134,200,0.45)]"
        >
          {/* Upper fin */}
          <path
            d="M7 9.5C13.5 11.5 20.5 16.5 26 21.5L19.5 19.5L5.5 12.2C4.6 11.7 5.4 9.0 7 9.5Z"
            fill="#E2F0FB"
          />
          {/* Lower fin */}
          <path
            d="M3.5 18.8C10.5 20.2 18.5 22.8 25.5 25.8L18.2 25.4L2.8 21.3C1.8 21.0 2.1 18.5 3.5 18.8Z"
            fill="#CBDCEB"
          />
          {/* Torso & legs */}
          <path
            d="M23 22.8L38.5 29.8L55.5 32.8C60.5 33.6 64.8 36.4 68.5 40.2L77.5 47.4C78.8 48.4 77.2 50.4 75.6 49.5L63.8 42.8L52.2 39.2L35.4 34.4L22.5 26.2L23 22.8Z"
            fill="#F0F4F8"
          />
          {/* Scuba tank */}
          <rect
            x="37.5"
            y="20.8"
            width="18"
            height="5.6"
            rx="2.8"
            transform="rotate(18 37.5 20.8)"
            fill="#93C5FD"
            fillOpacity="0.92"
          />
          {/* Head */}
          <circle cx="63.5" cy="34.2" r="4.6" fill="#F0F4F8" />
          {/* Rising bubbles */}
          <circle cx="67.5" cy="24.5" r="2.1" stroke="#7CC4F8" strokeWidth="1.1" fill="#3A86C8" fillOpacity="0.3" />
          <circle cx="72.2" cy="18.2" r="1.5" stroke="#7CC4F8" strokeWidth="1" fill="#3A86C8" fillOpacity="0.25" />
          <circle cx="66.2" cy="13.5" r="1.2" fill="#BAE6FD" fillOpacity="0.7" />
          <circle cx="70.4" cy="9.2" r="0.9" fill="#BAE6FD" fillOpacity="0.5" />
        </svg>

        <span className="font-display font-extralight uppercase text-[#E6F1FA] leading-none tracking-[0.28em] sm:tracking-[0.34em] text-[clamp(2.2rem,6vw,4.35rem)] pl-[0.14em] drop-shadow-[0_0_18px_rgba(58,134,200,0.3)]">
          DIVE
        </span>

        {/* Delicate Southern Cross 5-star constellation accent */}
        <svg
          viewBox="0 0 46 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="w-7 sm:w-9 md:w-10 h-auto ml-1 sm:ml-2 opacity-80 shrink-0"
        >
          {/* Gamma Crucis (top) */}
          <path d="M22 4L23.2 8.2L27.4 9.4L23.2 10.6L22 14.8L20.8 10.6L16.6 9.4L20.8 8.2L22 4Z" fill="#BAE6FD" fillOpacity="0.85" />
          {/* Beta Crucis (left) */}
          <path d="M9 22L10 25L13 26L10 27L9 30L8 27L5 26L8 25L9 22Z" fill="#E0F2FE" fillOpacity="0.75" />
          {/* Delta Crucis (right) */}
          <path d="M36 18L37 21L40 22L37 23L36 26L35 23L32 22L35 21L36 18Z" fill="#E0F2FE" fillOpacity="0.7" />
          {/* Epsilon Crucis (inner lower-right) */}
          <circle cx="29" cy="33" r="1.4" fill="#7CC4F8" fillOpacity="0.75" />
          {/* Alpha Crucis (bottom) */}
          <path d="M21 41L22.3 45.4L26.7 46.7L22.3 48L21 52.4L19.7 48L15.3 46.7L19.7 45.4L21 41Z" fill="#7CC4F8" fillOpacity="0.95" />
        </svg>
      </div>

      {/* Tracked AUSTRALIA subtitle */}
      <div className="mt-3 sm:mt-4 flex items-center gap-4">
        <span className="hidden sm:block w-10 h-[1px] bg-gradient-to-r from-transparent to-[#3A86C8]/60" />
        <p className="font-display font-light uppercase text-[#CBD5E1] text-xs sm:text-sm md:text-base tracking-[0.52em] pl-[0.52em]">
          AUSTRALIA
        </p>
        <span className="hidden sm:block w-10 h-[1px] bg-gradient-to-l from-transparent to-[#3A86C8]/60" />
      </div>
    </div>
  );
};

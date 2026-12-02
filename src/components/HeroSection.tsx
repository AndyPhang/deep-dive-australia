import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HERO_REEF_IMAGE } from '../data/expeditionsData';
import { HeroBrandLockup } from './BrandLogo';

interface HeroSectionProps {
  onExploreClick: () => void;
  onConditionsClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreClick,
  onConditionsClick,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const rimRef = useRef<HTMLDivElement | null>(null);
  const [imageError, setImageError] = useState(false);

  // Smooth 60fps interpolated dive torch spotlight using requestAnimationFrame + CSS custom properties
  useEffect(() => {
    const sectionEl = sectionRef.current;
    const overlayEl = overlayRef.current;
    const rimEl = rimRef.current;
    if (!sectionEl || !overlayEl || !rimEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let rect = sectionEl.getBoundingClientRect();
    let currentX = rect.width * 0.56;
    let currentY = rect.height * 0.46;
    let targetX = currentX;
    let targetY = currentY;
    let isPointerActive = false;
    let lastInteractionTime = 0;
    let rafId = 0;

    const updateRect = () => {
      rect = sectionEl.getBoundingClientRect();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const localX = e.clientX - rect.left;
      const localY = e.clientY - rect.top;
      if (localY >= 0 && localY <= rect.height) {
        targetX = localX;
        targetY = localY;
        isPointerActive = true;
        lastInteractionTime = performance.now();
      }
    };

    const handlePointerLeave = () => {
      isPointerActive = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        targetX = touch.clientX - rect.left;
        targetY = touch.clientY - rect.top;
        isPointerActive = true;
        lastInteractionTime = performance.now();
      }
    };

    const applyTorchPosition = (x: number, y: number) => {
      const xPx = `${x.toFixed(1)}px`;
      const yPx = `${y.toFixed(1)}px`;
      overlayEl.style.setProperty('--mouse-x', xPx);
      overlayEl.style.setProperty('--mouse-y', yPx);
      rimEl.style.setProperty('--mouse-x', xPx);
      rimEl.style.setProperty('--mouse-y', yPx);
    };

    applyTorchPosition(currentX, currentY);

    if (!prefersReducedMotion) {
      const animate = (now: number) => {
        // On touch devices or when idle before pointer movement, drift organically across the coral reef
        const idleTooLong = isCoarsePointer
          ? now - lastInteractionTime > 2600
          : !isPointerActive && now - lastInteractionTime > 1200;

        if (idleTooLong) {
          const t = now * 0.00042;
          targetX = rect.width * (0.5 + 0.24 * Math.sin(t * 1.15));
          targetY = rect.height * (0.52 + 0.19 * Math.cos(t * 0.85));
        }

        // Smooth lerp (0.11 gives silky underwater inertia at 60fps)
        currentX += (targetX - currentX) * 0.11;
        currentY += (targetY - currentY) * 0.11;
        applyTorchPosition(currentX, currentY);

        rafId = window.requestAnimationFrame(animate);
      };

      rafId = window.requestAnimationFrame(animate);
    }

    window.addEventListener('resize', updateRect, { passive: true });
    window.addEventListener('scroll', updateRect, { passive: true });
    sectionEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    sectionEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    sectionEl.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateRect);
      window.removeEventListener('scroll', updateRect);
      sectionEl.removeEventListener('pointermove', handlePointerMove);
      sectionEl.removeEventListener('pointerleave', handlePointerLeave);
      sectionEl.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-[100svh] h-screen flex flex-col items-center justify-center overflow-hidden bg-[#0B132B]"
    >
      {/* Full-bleed Great Barrier Reef Underwater Photography Layer */}
      {!imageError ? (
        <img
          src={HERO_REEF_IMAGE}
          alt="Sunlit coral gardens, tropical marine life, and a distant scuba diver on Australia's Great Barrier Reef"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#112A4E] via-[#0B132B] to-[#060B1A]"
        />
      )}

      {/* Near-Opaque Abyss Black-Blue Overlay with Dynamic Radial Dive Torch Cutout */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none will-change-[background]"
        style={{
          background:
            'radial-gradient(circle 225px at var(--mouse-x, 56%) var(--mouse-y, 46%), rgba(11, 19, 43, 0.04) 0%, rgba(11, 19, 43, 0.24) 44%, rgba(11, 19, 43, 0.78) 76%, rgba(11, 19, 43, 0.94) 100%)',
        }}
      />

      {/* Subtle Cool Cyan Bioluminescent Rim Tint at the Flashlight Beam Edge */}
      <div
        ref={rimRef}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle 250px at var(--mouse-x, 56%) var(--mouse-y, 46%), rgba(58, 134, 200, 0) 58%, rgba(58, 134, 200, 0.16) 80%, rgba(58, 134, 200, 0) 100%)',
        }}
      />

      {/* Subtle Top & Bottom Depth Vignette for Clean Transition */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#0B132B]/70 via-transparent to-[#0B132B]"
      />

      {/* Foreground Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center pt-10">
        <HeroBrandLockup />

        <p className="mt-8 sm:mt-10 max-w-xl text-base sm:text-lg md:text-[19px] font-light tracking-[0.04em] text-[#E2E8F0] leading-relaxed [text-wrap:balance] drop-shadow-[0_2px_12px_rgba(11,19,43,0.9)]">
          Private Expeditions into Australia&rsquo;s Unseen Abyss.
        </p>

        <p className="mt-3 font-mono text-xs tracking-[0.18em] text-[#94A3B8] uppercase">
          Great Barrier Reef &middot; Coral Sea &middot; 16&deg;28&prime;S 145&deg;27&prime;E
        </p>

        {/* Hero Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreClick}
            className="px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.16em] uppercase text-[#F0F4F8] bg-[#3A86C8] hover:bg-[#4995D6] border border-[#7CC4F8]/45 rounded-sm biolum-glow biolum-glow-hover transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4F8]"
          >
            Explore Expeditions
          </button>

          <button
            type="button"
            onClick={onConditionsClick}
            className="px-7 py-3.5 text-xs sm:text-[13px] font-medium tracking-[0.16em] uppercase text-[#F0F4F8] bg-[#1C2541]/45 hover:bg-[#1C2541]/75 backdrop-blur-md border border-white/20 hover:border-[#3A86C8]/60 rounded-sm transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7CC4F8]"
          >
            Live Conditions
          </button>
        </div>

        {/* Quiet Interactive Torch Hint */}
        <p className="mt-8 text-[11px] font-mono tracking-[0.14em] text-[#94A3B8]/80">
          Move cursor or drag across the reef to sweep the dive torch
        </p>
      </div>

      {/* Minimalist Animated Scroll Indicator */}
      <a
        href="#expeditions"
        aria-label="Scroll to Featured Expeditions"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#94A3B8] hover:text-[#F0F4F8] transition-colors group"
      >
        <span className="font-mono text-[10px] tracking-[0.26em] uppercase">Descend</span>
        <span className="w-[1px] h-7 bg-gradient-to-b from-[#3A86C8] to-transparent" />
        <ChevronDown
          className="w-4 h-4 -mt-2 text-[#7CC4F8] animate-bounce"
          strokeWidth={1.35}
        />
      </a>
    </section>
  );
};

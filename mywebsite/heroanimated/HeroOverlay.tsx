import React from 'react';
import { ArrowRight } from 'lucide-react';

export function HeroOverlay() {
  return (
    <>
      <div className="absolute top-6 left-4 sm:left-8 z-[60] text-xs font-semibold uppercase text-white tracking-[0.18em] opacity-90">
        TOONHUB
      </div>

      <div
        className="absolute inset-x-0 flex items-center justify-center pointer-events-none select-none z-2"
        style={{ top: '18%' }}
      >
        <span
          className="text-white uppercase whitespace-nowrap"
          style={{
            fontFamily: '"Anton", sans-serif',
            fontSize: 'clamp(90px, 28vw, 380px)',
            fontWeight: 900,
            opacity: 1,
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          3D SHAPE
        </span>
      </div>
    </>
  );
}

export function HeroActionLink() {
  return (
    <a
      href="#"
      className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 z-[60] flex items-center gap-2 text-white/95 hover:text-white transition-opacity duration-200 uppercase no-underline group"
      style={{ fontFamily: '"Anton", sans-serif' }}
    >
      <span
        style={{
          fontSize: 'clamp(20px, 4vw, 56px)',
          letterSpacing: '-0.02em',
          lineHeight: 1,
          fontWeight: 400,
        }}
      >
        DISCOVER IT
      </span>
      <ArrowRight className="w-5 h-5 sm:w-8 sm:h-8 group-hover:translate-x-1 transition-transform" strokeWidth={2.25} />
    </a>
  );
}

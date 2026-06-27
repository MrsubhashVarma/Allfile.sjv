import React from 'react';
import { IMAGES } from './heroData';

type HeroImageRole = 'center' | 'left' | 'right' | 'back';

type HeroCarouselProps = {
  getRole: (index: number) => HeroImageRole;
  getRoleStyles: (role: HeroImageRole) => React.CSSProperties;
};

export function HeroCarousel({ getRole, getRoleStyles }: HeroCarouselProps) {
  return (
    <div className="absolute inset-0 z-3">
      {IMAGES.map((img, i) => {
        const role = getRole(i);
        return (
          <div
            key={i}
            className="absolute"
            style={{
              aspectRatio: '0.6 / 1',
              ...getRoleStyles(role),
            }}
          >
            <img
              src={img.src}
              alt={`Figurine ${i + 1}`}
              draggable={false}
              className="w-full h-full object-contain object-bottom pointer-events-none"
            />
          </div>
        );
      })}
    </div>
  );
}

export type { HeroImageRole };

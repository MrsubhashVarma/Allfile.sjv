import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type HeroControlsProps = {
  onPrevious: () => void;
  onNext: () => void;
};

export function HeroControls({ onPrevious, onNext }: HeroControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={onPrevious}
        className="flex items-center justify-center rounded-full border-2 border-white w-12 h-12 sm:w-16 sm:h-16 text-white hover:scale-[1.08] hover:bg-white/12 transition-all duration-150"
        aria-label="Previous figurine"
      >
        <ArrowLeft size={26} strokeWidth={2.25} />
      </button>
      <button
        onClick={onNext}
        className="flex items-center justify-center rounded-full border-2 border-white w-12 h-12 sm:w-16 sm:h-16 text-white hover:scale-[1.08] hover:bg-white/12 transition-all duration-150"
        aria-label="Next figurine"
      >
        <ArrowRight size={26} strokeWidth={2.25} />
      </button>
    </div>
  );
}

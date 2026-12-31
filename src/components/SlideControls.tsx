import { ChevronRight } from 'lucide-react';

interface SlideControlsProps {
  onNext: () => void;
}

export function SlideControls({ onNext }: SlideControlsProps) {
  return (
    <div
      aria-label="Slide navigation"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex items-center justify-center px-4 pb-5 sm:pb-7"
    >
      <button
        type="button"
        onClick={onNext}
        aria-label="Next slide"
        className="pointer-events-auto group inline-flex min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF7C]/38 bg-[#0B0618]/80 px-6 py-2 text-xs font-medium tracking-[0.08em] text-[#F8F6F1]/92 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF7C] hover:bg-[#4B1D5E]/55 hover:text-[#D4AF7C]"
      >
        <span>Next</span>
        <ChevronRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </button>
    </div>
  );
}

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { MemoryImageAsset } from '../config/images';
import { MemoryText, SITE_CONTENT } from '../config/siteContent';

export interface CombinedMemory {
  asset: MemoryImageAsset;
  text: MemoryText;
}

interface PhotoLightboxProps {
  items: CombinedMemory[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function PhotoLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.text.caption}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070310]/94 px-4 py-8 backdrop-blur-md sm:px-8"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={SITE_CONTENT.memories.lightboxCloseLabel}
          className="mb-4 inline-flex min-h-[40px] items-center gap-2 self-end rounded-full border border-[#D4AF7C]/35 bg-[#140A26]/80 px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] transition-colors hover:border-[#D4AF7C] hover:text-[#D4AF7C]"
        >
          <span>{SITE_CONTENT.memories.lightboxCloseLabel}</span>
          <X size={15} />
        </button>

        <div className="relative w-full overflow-hidden rounded-2xl border border-[#D4AF7C]/35 bg-[#140A26] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
          <div className="aspect-video w-full">
            <img
              src={current.asset.src}
              alt={current.asset.alt}
              referrerPolicy="no-referrer"
              style={{ objectPosition: current.asset.objectPosition }}
              className="h-full w-full object-cover"
            />
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                aria-label={SITE_CONTENT.memories.lightboxPrevLabel}
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF7C]/40 bg-[#0B0618]/75 text-[#F8F6F1] backdrop-blur-sm transition-colors hover:border-[#D4AF7C] hover:text-[#D4AF7C]"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                aria-label={SITE_CONTENT.memories.lightboxNextLabel}
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4AF7C]/40 bg-[#0B0618]/75 text-[#F8F6F1] backdrop-blur-sm transition-colors hover:border-[#D4AF7C] hover:text-[#D4AF7C]"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        <div className="mt-5 max-w-2xl text-center">
          <p className="text-xs tracking-[0.18em] text-[#D4AF7C]/85">
            {current.text.eyebrow}
          </p>
          <p className="mt-2 font-serif text-xl italic text-[#F8F6F1] sm:text-2xl">
            {current.text.caption}
          </p>
          {current.text.subtitle && (
            <p className="mt-1 text-sm text-[#C9B3DF]/85">
              {current.text.subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

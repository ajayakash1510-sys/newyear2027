import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SITE_CONTENT, WishItem } from '../config/siteContent';
import { useReveal } from '../hooks/useReveal';

interface WishesSectionProps {
  onWishSelect?: () => void;
}

export function WishesSection({ onWishSelect }: WishesSectionProps) {
  const { wishes } = SITE_CONTENT;
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.1 });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedWish: WishItem | null =
    selectedIndex !== null && wishes.items[selectedIndex]
      ? wishes.items[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight' && wishes.items.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % wishes.items.length,
        );
      }
      if (e.key === 'ArrowLeft' && wishes.items.length > 1) {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + wishes.items.length) % wishes.items.length,
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [selectedIndex, wishes.items.length]);

  const handleOpenWish = (idx: number) => {
    setSelectedIndex(idx);
    onWishSelect?.();
  };

  return (
    <section
      id="wishes"
      ref={ref}
      className="relative scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div
          className={`reveal-base mx-auto max-w-2xl text-center ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF7C]/90">
            {wishes.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.1rem,4.4vw,3.35rem)] font-medium leading-[1.14] text-[#F8F6F1]">
            {wishes.heading}
          </h2>
          {wishes.subtitle && (
            <p className="mt-3 text-[15px] leading-relaxed text-[#C9B3DF]/85 sm:text-base">
              {wishes.subtitle}
            </p>
          )}
        </div>

        {/* Equal-sized 4-column desktop grid — all 8 cards share identical width and height */}
        <div className="mt-14 grid grid-cols-1 gap-5 auto-rows-fr sm:grid-cols-2 lg:grid-cols-4">
          {wishes.items.map((wish, idx) => {
            const indexLabel = String(idx + 1).padStart(2, '0');
            return (
              <button
                key={wish.id}
                type="button"
                onClick={() => handleOpenWish(idx)}
                className={`reveal-base group flex h-[216px] w-full flex-col justify-between rounded-2xl border border-[#D4AF7C]/22 bg-[#140A26]/78 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF7C]/60 hover:bg-[#1E0F36]/90 hover:shadow-[0_18px_42px_rgba(75,29,94,0.36)] sm:h-[236px] ${
                  isVisible ? 'reveal-visible' : ''
                }`}
                style={{ transitionDelay: `${Math.min(idx * 55, 380)}ms` }}
              >
                {/* Top: Quiet card number & category/theme */}
                <div className="flex min-w-0 items-center gap-2 text-xs text-[#D4AF7C]/85">
                  <span className="shrink-0 tabular-nums tracking-[0.14em]">
                    {indexLabel}
                  </span>
                  {wish.theme && (
                    <>
                      <span aria-hidden="true" className="shrink-0 text-[#8E6CB1]/60">
                        ·
                      </span>
                      <span className="truncate text-[#C9B3DF]/85">
                        {wish.theme}
                      </span>
                    </>
                  )}
                </div>

                {/* Middle: Clean wish title only (no message preview on front) */}
                <h3 className="my-auto py-3 font-serif text-[1.48rem] font-medium leading-[1.24] text-[#F8F6F1] transition-colors group-hover:text-[#E6CBA3]">
                  {wish.heading}
                </h3>

                {/* Bottom: Subtle Open wish prompt */}
                <div className="flex items-center justify-between border-t border-[#D4AF7C]/15 pt-4 text-xs tracking-[0.04em] text-[#D4AF7C]/80 transition-colors group-hover:text-[#D4AF7C]">
                  <span>{wishes.readCardHint}</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Focused wish reader modal */}
      {selectedWish && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedWish.heading}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070310]/88 px-5 py-8 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="animate-letter-rise relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#D4AF7C]/40 bg-gradient-to-b from-[#1E0F36] to-[#120822] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.65)] sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-2 text-xs text-[#D4AF7C]/90">
                <span className="shrink-0 tabular-nums tracking-[0.14em]">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(wishes.items.length).padStart(2, '0')}
                </span>
                {selectedWish.theme && (
                  <>
                    <span aria-hidden="true" className="shrink-0 text-[#8E6CB1]/60">
                      ·
                    </span>
                    <span className="truncate text-[#C9B3DF]">
                      {selectedWish.theme}
                    </span>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label={wishes.modalCloseLabel}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full border border-[#D4AF7C]/35 px-3.5 py-1.5 text-xs font-medium tracking-[0.04em] text-[#F8F6F1]/90 transition-colors hover:border-[#D4AF7C] hover:text-[#D4AF7C]"
              >
                <span>{wishes.modalCloseLabel}</span>
                <X size={14} aria-hidden="true" />
              </button>
            </div>

            <div
              aria-hidden="true"
              className="my-6 h-px w-14 bg-gradient-to-r from-[#D4AF7C]/70 to-transparent"
            />

            <h3 className="font-serif text-[clamp(1.85rem,4vw,2.5rem)] font-medium leading-[1.2] text-[#F8F6F1]">
              {selectedWish.heading}
            </h3>

            <p className="mt-5 whitespace-pre-line text-[15.5px] leading-[1.82] text-[#F8F6F1]/86 sm:text-base">
              {selectedWish.message}
            </p>

            {wishes.items.length > 1 && (
              <div className="mt-9 flex items-center justify-between border-t border-[#D4AF7C]/15 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + wishes.items.length) %
                        wishes.items.length,
                    )
                  }
                  className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-[#F8F6F1]/80 transition-colors hover:text-[#D4AF7C]"
                >
                  <ChevronLeft size={16} />
                  <span>{wishes.modalPrevLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % wishes.items.length)
                  }
                  className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium text-[#F8F6F1]/80 transition-colors hover:text-[#D4AF7C]"
                >
                  <span>{wishes.modalNextLabel}</span>
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

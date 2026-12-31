import { ArrowUp, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { SITE_CONTENT } from '../config/siteContent';
import { useReveal } from '../hooks/useReveal';

interface FinalSurpriseSectionProps {
  onEnterFinale: () => void;
  onLeaveFinale: () => void;
  onLaunchFireworks: () => void;
  onReplay: () => void;
  showRestart: boolean;
}

export function FinalSurpriseSection({
  onEnterFinale,
  onLeaveFinale,
  onLaunchFireworks,
  onReplay,
  showRestart,
}: FinalSurpriseSectionProps) {
  const { finalSurprise, footer } = SITE_CONTENT;
  const { ref: revealRef, isVisible } = useReveal<HTMLDivElement>({
    threshold: 0.16,
  });
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            onEnterFinale();
          } else {
            onLeaveFinale();
          }
        });
      },
      { threshold: 0.35 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [onEnterFinale, onLeaveFinale]);

  return (
    <section
      id="surprise"
      ref={sectionRef}
      className="relative flex min-h-[calc(100dvh-9rem)] w-full flex-col justify-between overflow-hidden px-6 pb-4 pt-8 sm:px-10 sm:pt-10"
    >
      {/* Celebratory ambient plum, blush & champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 52% at 50% 42%, rgba(75, 29, 94, 0.42) 0%, rgba(142, 108, 177, 0.12) 48%, transparent 78%)',
        }}
      />

      <div
        ref={revealRef}
        className={`reveal-base relative z-10 mx-auto my-auto flex max-w-3xl flex-col items-center text-center ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <p className="text-xs font-medium tracking-[0.22em] text-[#D4AF7C]/90 sm:text-sm">
          {finalSurprise.eyebrow}
        </p>

        {/* Glowing animated display year */}
        <p
          className="gold-shimmer-text mt-4 font-serif text-[clamp(4.4rem,15vw,10rem)] font-semibold leading-[0.95] tracking-tight tabular-nums"
          style={{
            filter: 'drop-shadow(0 0 38px rgba(212, 175, 124, 0.25))',
          }}
        >
          {finalSurprise.yearDisplay}
        </p>

        <h2 className="mt-5 font-serif text-[clamp(2rem,4.5vw,3.35rem)] font-medium leading-[1.15] text-[#F8F6F1]">
          {finalSurprise.heading}
        </h2>

        <div
          aria-hidden="true"
          className="my-7 h-px w-20 bg-gradient-to-r from-transparent via-[#D4AF7C]/70 to-transparent"
        />

        <div className="max-w-[58ch] space-y-4 text-[15.5px] leading-[1.82] text-[#F8F6F1]/86 sm:text-[17px]">
          {finalSurprise.messageParagraphs.map((paragraph, index) => (
            <p
              key={`final-p-${index}`}
              className="whitespace-pre-line"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {finalSurprise.closingSignature && (
          <p className="mt-9 font-script text-[2.45rem] leading-none text-[#F7B6C2] sm:text-[3rem]">
            {finalSurprise.closingSignature}
          </p>
        )}

        {/* Real interactive finale actions */}
        <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onLaunchFireworks}
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-[#D4AF7C] bg-[#D4AF7C] px-7 py-3 text-sm font-medium tracking-[0.04em] text-[#0B0618] shadow-[0_0_32px_rgba(212,175,124,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E6CBA3] hover:shadow-[0_0_40px_rgba(212,175,124,0.45)]"
          >
            <Sparkles size={16} />
            <span>{finalSurprise.fireworksButtonLabel}</span>
          </button>

          {showRestart && (
            <button
              type="button"
              onClick={onReplay}
              className="animate-fade-rise inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#D4AF7C]/55 bg-[#140A26]/72 px-7 py-3 text-sm font-medium tracking-[0.04em] text-[#F8F6F1] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF7C] hover:text-[#D4AF7C]"
            >
              <ArrowUp size={15} aria-hidden="true" />
              <span>Start the Surprise Again ✨</span>
            </button>
          )}
        </div>
      </div>

      {/* Quiet footer */}
      <footer className="relative z-10 mx-auto mt-20 flex w-full max-w-5xl flex-col items-center justify-center gap-2 border-t border-[#D4AF7C]/15 pt-7 text-center text-xs tracking-[0.08em] text-[#C9B3DF]/70 sm:flex-row sm:justify-between">
        <p>{footer.dedicationLine}</p>
        <p>{footer.yearNote}</p>
      </footer>
    </section>
  );
}

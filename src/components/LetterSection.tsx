import { MailOpen, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { SITE_CONTENT } from '../config/siteContent';
import { useReveal } from '../hooks/useReveal';
import { FloatingHeartsOverlay } from './FloatingHeartsOverlay';

interface LetterSectionProps {
  onOpenLetter?: () => void;
}

export function LetterSection({ onOpenLetter }: LetterSectionProps) {
  const { letter } = SITE_CONTENT;
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.12 });
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open'>('sealed');
  const [heartBurstKey, setHeartBurstKey] = useState(0);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    setHeartBurstKey((k) => k + 1);
    onOpenLetter?.();

    window.setTimeout(() => {
      setStage('open');
    }, 620);
  };

  const handleClose = () => {
    setStage('sealed');
  };

  const isFlapOpen = stage === 'opening' || stage === 'open';

  return (
    <section
      id="letter"
      ref={ref}
      className="relative flex w-full flex-col justify-center overflow-hidden px-5 py-8 sm:px-8 sm:py-10"
    >
      {/* Floating blush-pink, champagne-gold, and lavender hearts on open */}
      <FloatingHeartsOverlay burstKey={heartBurstKey} count={18} />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Section header */}
        <div
          className={`reveal-base mx-auto max-w-xl text-center ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF7C]/90">
            {letter.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-[clamp(2.1rem,4.4vw,3.35rem)] font-medium leading-[1.14] text-[#F8F6F1]">
            {letter.heading}
          </h2>
          {letter.subtitle && (
            <p className="mt-3 text-[15px] leading-relaxed text-[#C9B3DF]/85">
              {letter.subtitle}
            </p>
          )}
        </div>

        {/* Sealed / Opening Envelope Stage */}
        {stage !== 'open' && (
          <div
            className={`reveal-base mt-14 flex flex-col items-center ${
              isVisible ? 'reveal-visible' : ''
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <div className="envelope-perspective relative w-full max-w-[440px]">
              {/* Soft plum & champagne glow behind envelope */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full opacity-60 blur-3xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(75, 29, 94, 0.72) 0%, rgba(247, 182, 194, 0.14) 55%, transparent 78%)',
                }}
              />

              <button
                type="button"
                onClick={handleOpen}
                aria-label={`${letter.openButtonLabel} — ${letter.envelopeLabel}`}
                className="animate-soft-float group relative block aspect-[3/2] w-full cursor-pointer rounded-2xl text-left focus-visible:outline-offset-4"
              >
                {/* Subtle stationery peeking out above the envelope rim as flap opens */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-7 top-4 z-[5] h-36 rounded-t-xl border border-[#D4AF7C]/40 bg-[#F8F6F1] shadow-[0_-10px_28px_rgba(0,0,0,0.28)] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    stage === 'opening'
                      ? '-translate-y-16 opacity-100'
                      : 'translate-y-4 opacity-0'
                  }`}
                >
                  <div className="mx-auto mt-6 h-px w-20 bg-[#D4AF7C]/70" />
                  <div className="mx-auto mt-3.5 h-1.5 w-32 rounded-full bg-[#4B1D5E]/15" />
                  <div className="mx-auto mt-2.5 h-1.5 w-24 rounded-full bg-[#4B1D5E]/10" />
                </div>

                {/* Envelope body */}
                <div className="relative z-[6] h-full w-full overflow-hidden rounded-2xl border border-[#D4AF7C]/50 bg-gradient-to-br from-[#3C164D] via-[#2A0E38] to-[#1D0A28] shadow-[0_28px_72px_rgba(0,0,0,0.62)]">
                  {/* Subtle gold inner hairline */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF7C]/18"
                  />

                  {/* Lower envelope geometric folds (SVG for crisp beveled gold edges) */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 440 293"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <polygon
                      points="0,0 220,162 0,293"
                      fill="rgba(75,29,94,0.42)"
                    />
                    <polygon
                      points="440,0 220,162 440,293"
                      fill="rgba(56,20,72,0.52)"
                    />
                    <polygon
                      points="0,293 220,148 440,293"
                      fill="rgba(42,14,56,0.92)"
                    />
                    <polyline
                      points="0,293 220,148 440,293"
                      fill="none"
                      stroke="rgba(212,175,124,0.38)"
                      strokeWidth="1"
                    />
                  </svg>

                  {/* Recipient lettering on lower flap */}
                  <div className="absolute inset-x-0 bottom-6 flex flex-col items-center text-center sm:bottom-8">
                    <p className="font-script text-[1.95rem] leading-none text-[#E6CBA3] sm:text-[2.25rem]">
                      {letter.envelopeLabel}
                    </p>
                    <p className="mt-2 text-[11px] tracking-[0.18em] text-[#F7B6C2]/80">
                      {letter.envelopeSubLabel}
                    </p>
                  </div>
                </div>

                {/* Top 3D animated triangular flap */}
                <div
                  aria-hidden="true"
                  className={`envelope-flap pointer-events-none absolute inset-x-0 top-0 z-10 h-[56%] ${
                    isFlapOpen ? 'envelope-flap-open' : ''
                  }`}
                >
                  <svg
                    viewBox="0 0 440 164"
                    preserveAspectRatio="none"
                    className="h-full w-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.4)]"
                  >
                    <polygon
                      points="0,0 440,0 220,156"
                      fill="#4B1D5E"
                      stroke="rgba(212,175,124,0.55)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                {/* Embossed champagne-gold & blush heart wax seal */}
                <div
                  aria-hidden="true"
                  className={`absolute left-1/2 top-[49%] z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E6CBA3]/85 bg-gradient-to-br from-[#D4AF7C] via-[#C69A61] to-[#9E733E] shadow-[0_6px_22px_rgba(212,175,124,0.45)] transition-all duration-500 group-hover:scale-110 ${
                    isFlapOpen ? 'scale-50 opacity-0' : 'scale-100 opacity-100'
                  }`}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="#F8F6F1"
                    className="drop-shadow-sm"
                  >
                    <path d="M12 20.5l-1.35-1.23C5.2 14.32 2 11.42 2 7.85 2 5 4.24 2.75 7.1 2.75c1.61 0 3.16.75 4.17 1.94a5.5 5.5 0 0 1 4.17-1.94c2.86 0 5.1 2.25 5.1 5.1 0 3.57-3.2 6.47-8.65 11.42L12 20.5z" />
                  </svg>
                </div>
              </button>
            </div>

            <button
              type="button"
              onClick={handleOpen}
              disabled={stage !== 'sealed'}
              className="mt-10 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#D4AF7C]/65 bg-[#4B1D5E]/40 px-7 py-3 text-xs font-medium tracking-[0.06em] text-[#F8F6F1] transition-all duration-200 hover:border-[#D4AF7C] hover:bg-[#D4AF7C] hover:text-[#0B0618] disabled:opacity-60"
            >
              <MailOpen size={15} />
              <span>{letter.openButtonLabel}</span>
            </button>
          </div>
        )}

        {/* Revealed Keepsake Letter */}
        {stage === 'open' && (
          <div className="animate-letter-rise mt-12">
            <article className="relative overflow-hidden rounded-2xl border border-[#D4AF7C]/55 bg-[#F8F6F1] px-7 py-10 text-[#221030] shadow-[0_32px_90px_rgba(0,0,0,0.62)] sm:px-14 sm:py-14">
              {/* Subtle double inner border frame like archival stationery */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF7C]/35 sm:inset-4"
              />

              <div className="relative z-10 mx-auto max-w-[58ch]">
                {/* Quiet date line & tiny blush heart */}
                <div className="flex items-center justify-between gap-4 border-b border-[#4B1D5E]/12 pb-5">
                  <p className="text-xs tracking-[0.14em] text-[#4B1D5E]/72">
                    {letter.dateLine}
                  </p>
                  <svg
                    aria-hidden="true"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="#D4AF7C"
                    className="shrink-0 opacity-85"
                  >
                    <path d="M12 20.5l-1.35-1.23C5.2 14.32 2 11.42 2 7.85 2 5 4.24 2.75 7.1 2.75c1.61 0 3.16.75 4.17 1.94a5.5 5.5 0 0 1 4.17-1.94c2.86 0 5.1 2.25 5.1 5.1 0 3.57-3.2 6.47-8.65 11.42L12 20.5z" />
                  </svg>
                </div>

                {/* Letter heading */}
                {letter.letterHeading && (
                  <h3 className="mt-7 font-serif text-[clamp(1.75rem,3.6vw,2.45rem)] font-semibold leading-[1.2] text-[#2A0E38]">
                    {letter.letterHeading}
                  </h3>
                )}

                {/* Greeting */}
                {letter.greeting && (
                  <p className="mt-6 font-serif text-xl font-medium italic text-[#4B1D5E] sm:text-2xl">
                    {letter.greeting}
                  </p>
                )}

                {/* Editable body paragraphs */}
                <div className="mt-7 space-y-5 text-[15.5px] leading-[1.86] text-[#2B1938] sm:text-[16.5px]">
                  {letter.paragraphs.map((paragraph, index) => (
                    <p
                      key={`letter-p-${index}`}
                      className="whitespace-pre-line"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Closing & handwritten signature */}
                {(letter.closing || letter.signature) && (
                  <div className="mt-9 border-t border-[#4B1D5E]/12 pt-6">
                    {letter.closing && (
                      <p className="whitespace-pre-line font-serif text-lg italic text-[#4B1D5E]/90">
                        {letter.closing}
                      </p>
                    )}
                    {letter.signature && (
                      <p className="mt-2 font-script text-[2.8rem] leading-none text-[#4B1D5E] sm:text-[3.3rem]">
                        {letter.signature}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </article>

            {/* Replay envelope interaction */}
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#D4AF7C]/35 px-6 py-2.5 text-xs font-medium tracking-[0.05em] text-[#E6CBA3] transition-colors hover:border-[#D4AF7C] hover:text-[#F8F6F1]"
              >
                <RotateCcw size={14} />
                <span>{letter.closeButtonLabel}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

import { ArrowRight } from 'lucide-react';
import { SITE_CONTENT } from '../config/siteContent';

interface OpeningScreenProps {
  isExiting: boolean;
  onEnter: () => void;
}

export function OpeningScreen({ isExiting, onEnter }: OpeningScreenProps) {
  const { opening } = SITE_CONTENT;

  return (
    <section
      aria-label="Opening welcome"
      className={`fixed inset-0 z-40 flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-12 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isExiting
          ? 'pointer-events-none scale-105 opacity-0'
          : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle layered plum & champagne radial aura for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 46%, rgba(75, 29, 94, 0.56) 0%, rgba(11, 6, 24, 0.4) 55%, rgba(11, 6, 24, 0.85) 100%)',
        }}
      />

      {/* Soft horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-14%] left-1/2 h-[38vh] w-[92vw] -translate-x-1/2 rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(212, 175, 124, 0.28) 0%, rgba(142, 108, 177, 0.16) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        {/* Quiet unboxed eyebrow */}
        <p
          className="animate-fade-rise text-xs font-medium tracking-[0.22em] text-[#D4AF7C]/90 sm:text-sm"
          style={{ animationDelay: '120ms' }}
        >
          {opening.eyebrow}
        </p>

        {/* Delicate hairline accent */}
        <div
          aria-hidden="true"
          className="animate-fade-rise my-6 h-px w-20 bg-gradient-to-r from-transparent via-[#D4AF7C]/70 to-transparent"
          style={{ animationDelay: '220ms' }}
        />

        {/* Main display greeting */}
        <h1
          className="animate-fade-rise font-serif text-[clamp(2.6rem,6vw,4.75rem)] font-medium leading-[1.08] tracking-tight text-[#F8F6F1]"
          style={{ animationDelay: '320ms' }}
        >
          {opening.greeting}
        </h1>

        {/* Cursive recipient highlight */}
        <p
          className="animate-fade-rise gold-shimmer-text mt-2 font-script text-[clamp(3.2rem,8.5vw,5.6rem)] leading-[1.12] px-2"
          style={{ animationDelay: '480ms' }}
        >
          {opening.recipientDisplay}
        </p>

        {/* Supporting subtitle */}
        <p
          className="animate-fade-rise mt-5 max-w-lg text-[15px] leading-relaxed text-[#F8F6F1]/78 sm:text-base"
          style={{ animationDelay: '640ms' }}
        >
          {opening.subtitle}
        </p>

        {/* Single primary CTA */}
        <div
          className="animate-fade-rise mt-10"
          style={{ animationDelay: '800ms' }}
        >
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex min-h-[48px] items-center justify-center gap-3 whitespace-nowrap rounded-full border border-[#D4AF7C]/75 bg-[#4B1D5E]/45 px-9 py-3.5 text-sm font-medium tracking-[0.06em] text-[#F8F6F1] shadow-[0_0_32px_rgba(212,175,124,0.18)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF7C] hover:bg-[#D4AF7C] hover:text-[#0B0618] hover:shadow-[0_0_40px_rgba(212,175,124,0.38)] active:translate-y-0"
          >
            <span>{opening.enterButtonLabel}</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Quiet closing hint */}
        {opening.hintText && (
          <p
            className="animate-fade-rise mt-8 text-xs tracking-[0.08em] text-[#8E6CB1]/90"
            style={{ animationDelay: '960ms' }}
          >
            {opening.hintText}
          </p>
        )}
      </div>
    </section>
  );
}

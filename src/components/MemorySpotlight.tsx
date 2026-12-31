import { Maximize2 } from 'lucide-react';
import { useState } from 'react';
import { MemoryImageAsset } from '../config/images';
import { MemoryText, SITE_CONTENT } from '../config/siteContent';
import { useReveal } from '../hooks/useReveal';

interface MemorySpotlightProps {
  sectionId: string;
  memoryNumber: '01' | '02' | '03';
  asset: MemoryImageAsset;
  text: MemoryText;
  onOpenLightbox: (assetId: MemoryImageAsset['id']) => void;
}

export function MemorySpotlight({
  sectionId,
  memoryNumber,
  asset,
  text,
  onOpenLightbox,
}: MemorySpotlightProps) {
  const { ref, isVisible } = useReveal<HTMLElement>({ threshold: 0.14 });
  const [imageFailed, setImageFailed] = useState(false);

  const hasValidImage = Boolean(asset.src.trim()) && !imageFailed;

  return (
    <section
      id={sectionId}
      ref={ref}
      className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
    >
      <figure className="mx-auto max-w-5xl">
        {/* Subtle chapter header above photograph */}
        <div
          className={`reveal-base mb-6 text-center ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4AF7C]/90">
            {text.eyebrow}
          </p>
        </div>

        {/* 16:9 Framed Landscape Photograph */}
        <div
          className={`reveal-zoom relative ${isVisible ? 'reveal-visible' : ''}`}
        >
          {/* Ambient soft plum & gold back-glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] opacity-55 blur-2xl"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(75, 29, 94, 0.55) 0%, rgba(212, 175, 124, 0.14) 55%, transparent 78%)',
            }}
          />

          <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-[#D4AF7C]/35 bg-[#120822] shadow-[0_24px_64px_rgba(0,0,0,0.52)]">
            {hasValidImage ? (
              <button
                type="button"
                onClick={() => onOpenLightbox(asset.id)}
                className="relative block h-full w-full cursor-pointer text-left focus-visible:outline-offset-[-3px]"
                aria-label={`${text.caption} — expand photograph`}
              >
                <img
                  src={asset.src}
                  alt={asset.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  style={{ objectPosition: asset.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
                {/* Delicate edge vignette preserving faces */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0618]/45 via-transparent to-[#0B0618]/12 opacity-60 transition-opacity duration-500 group-hover:opacity-80"
                />
                {/* Quiet expand affordance */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF7C]/45 bg-[#0B0618]/65 text-[#F8F6F1] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100"
                >
                  <Maximize2 size={16} />
                </span>
              </button>
            ) : (
              /* Luxury archival 16:9 placeholder — zero stock photos, zero broken icons */
              <div
                className="relative flex h-full w-full flex-col items-center justify-center px-6 text-center"
                style={{
                  background:
                    'radial-gradient(ellipse 80% 70% at 50% 42%, rgba(75, 29, 94, 0.45) 0%, rgba(18, 8, 34, 0.96) 72%)',
                }}
              >
                {/* Delicate gold hairline inner frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF7C]/18 sm:inset-5"
                />

                {/* Minimal corner marks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 top-5 h-5 w-5 border-l border-t border-[#D4AF7C]/55 sm:left-7 sm:top-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-5 h-5 w-5 border-r border-t border-[#D4AF7C]/55 sm:right-7 sm:top-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 left-5 h-5 w-5 border-b border-l border-[#D4AF7C]/55 sm:bottom-7 sm:left-7"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 right-5 h-5 w-5 border-b border-r border-[#D4AF7C]/55 sm:bottom-7 sm:right-7"
                />

                {/* Subtle heart-star emblem */}
                <svg
                  aria-hidden="true"
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  className="mb-4 text-[#D4AF7C]/65"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    strokeDasharray="2 3"
                  />
                  <path
                    d="M18 10L19.9 15.8L25.7 17.7L19.9 19.6L18 25.4L16.1 19.6L10.3 17.7L16.1 15.8L18 10Z"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="rgba(247,182,194,0.14)"
                  />
                </svg>

                <p className="font-serif text-xl text-[#F8F6F1]/90 sm:text-2xl">
                  Photograph {memoryNumber}
                  <span className="mx-2 text-[#D4AF7C]/65" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#D4AF7C]/90">{asset.fileHint}</span>
                </p>

                <p className="mt-2 text-xs tracking-[0.14em] text-[#C9B3DF]/75 sm:text-[13px]">
                  {SITE_CONTENT.memories.placeholderLabel}
                </p>

                <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#F8F6F1]/50">
                  {SITE_CONTENT.memories.placeholderCaption}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Editable caption & subtitle */}
        <figcaption
          className={`reveal-base mx-auto mt-6 max-w-2xl text-center ${
            isVisible ? 'reveal-visible' : ''
          }`}
          style={{ transitionDelay: '120ms' }}
        >
          <p className="whitespace-pre-line font-serif text-xl italic leading-snug text-[#F8F6F1]/94 sm:text-2xl">
            {text.caption}
          </p>
          {text.subtitle && (
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#C9B3DF]/82">
              {text.subtitle}
            </p>
          )}
        </figcaption>
      </figure>
    </section>
  );
}

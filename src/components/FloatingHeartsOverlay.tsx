import { useMemo } from 'react';

interface FloatingHeartsOverlayProps {
  /** Incrementing key triggers a fresh burst of delicate floating hearts */
  burstKey: number;
  count?: number;
}

const COLORS = ['#F7B6C2', '#D4AF7C', '#B695D4'];

export function FloatingHeartsOverlay({
  burstKey,
  count = 16,
}: FloatingHeartsOverlayProps) {
  const hearts = useMemo(() => {
    if (burstKey <= 0) return [];
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx + 1) * 137.5 + burstKey * 31;
      const left = 10 + ((seed * 7) % 80);
      const size = 12 + (idx % 5) * 4;
      const delay = (idx % 8) * 0.14;
      const duration = 2.8 + (idx % 4) * 0.55;
      const sway = (idx % 2 === 0 ? 1 : -1) * (16 + (idx % 4) * 12);
      const rot = (idx % 2 === 0 ? -1 : 1) * (6 + (idx % 5) * 4);
      const color = COLORS[idx % COLORS.length];
      return { id: `${burstKey}-${idx}`, left, size, delay, duration, sway, rot, color };
    });
  }, [burstKey, count]);

  if (burstKey <= 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {hearts.map((h) => (
        <svg
          key={h.id}
          viewBox="0 0 24 24"
          className="heart-particle absolute bottom-10"
          style={
            {
              left: `${h.left}%`,
              width: `${h.size}px`,
              height: `${h.size}px`,
              color: h.color,
              '--heart-delay': `${h.delay}s`,
              '--heart-duration': `${h.duration}s`,
              '--heart-sway': `${h.sway}px`,
              '--heart-rot': `${h.rot}deg`,
              '--heart-opacity': '0.88',
              filter: `drop-shadow(0 0 8px ${h.color}66)`,
            } as React.CSSProperties
          }
          fill="currentColor"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      ))}
    </div>
  );
}

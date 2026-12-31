import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export interface AtmosphereHandle {
  launchBurst: (options?: { count?: number; intensity?: 'gentle' | 'grand' }) => void;
  launchHeartWave: (count?: number) => void;
}

interface AtmosphereCanvasProps {
  /** 'opening' | 'story' | 'finale' */
  mode: 'opening' | 'story' | 'finale';
  /** Subtle ambient heart drift toggle */
  showAmbientHearts?: boolean;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  color: string;
}

interface DustMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

interface FloatingHeart {
  x: number;
  y: number;
  vy: number;
  size: number;
  swayPhase: number;
  swayAmp: number;
  alpha: number;
  maxAlpha: number;
  rotation: number;
  color: string;
  life: number;
  maxLife: number;
}

interface FireworkRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  sizeScale: number;
}

interface FireworkSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  color: string;
  drag: number;
  gravity: number;
  twinkle: boolean;
  trail: Array<{ x: number; y: number }>;
}

const STAR_COLORS = ['#F8F6F1', '#D4AF7C', '#E6CBA3', '#C9B3DF'];
const FIREWORK_PALETTES = [
  ['#D4AF7C', '#F8F6F1', '#E6CBA3'], // Champagne gold
  ['#F7B6C2', '#F8F6F1', '#D4AF7C'], // Soft blush pink & gold
  ['#8E6CB1', '#C9B3DF', '#F8F6F1'], // Soft lavender & pearl
  ['#D4AF7C', '#F7B6C2', '#8E6CB1'], // Signature trio
];
const HEART_COLORS = ['#F7B6C2', '#D4AF7C', '#B695D4'];

function drawHeartPath(ctx: CanvasRenderingContext2D, size: number) {
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.65);
  ctx.bezierCurveTo(-s * 1.15, -s * 0.05, -s * 1.1, -s * 1.05, 0, -s * 0.35);
  ctx.bezierCurveTo(s * 1.1, -s * 1.05, s * 1.15, -s * 0.05, 0, s * 0.65);
  ctx.closePath();
}

export const AtmosphereCanvas = forwardRef<AtmosphereHandle, AtmosphereCanvasProps>(
  function AtmosphereCanvas({ mode, showAmbientHearts = true }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const modeRef = useRef(mode);
    const showHeartsRef = useRef(showAmbientHearts);
    const launchRocketRef = useRef<(options?: { sizeScale?: number; xRatio?: number }) => void>(
      () => {},
    );
    const spawnHeartRef = useRef<(count?: number, boost?: boolean) => void>(() => {});

    useEffect(() => {
      modeRef.current = mode;
    }, [mode]);

    useEffect(() => {
      showHeartsRef.current = showAmbientHearts;
    }, [showAmbientHearts]);

    useImperativeHandle(ref, () => ({
      launchBurst: ({ count = 3, intensity = 'grand' } = {}) => {
        for (let i = 0; i < count; i += 1) {
          const delay = i * (intensity === 'grand' ? 280 : 420);
          window.setTimeout(() => {
            launchRocketRef.current({
              sizeScale:
                intensity === 'grand'
                  ? 1.05 + Math.random() * 0.45
                  : 0.72 + Math.random() * 0.25,
              xRatio: 0.16 + Math.random() * 0.68,
            });
          }, delay);
        }
      },
      launchHeartWave: (count = 10) => {
        spawnHeartRef.current(count, true);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let rafId = 0;

      const isMobile = () => width < 768;

      const stars: Star[] = [];
      const dust: DustMote[] = [];
      const hearts: FloatingHeart[] = [];
      const rockets: FireworkRocket[] = [];
      const sparks: FireworkSpark[] = [];

      const seedScene = () => {
        stars.length = 0;
        dust.length = 0;

        const starCount = isMobile() ? 72 : 145;
        for (let i = 0; i < starCount; i += 1) {
          stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: Math.random() < 0.14 ? 1.4 + Math.random() * 1.1 : 0.45 + Math.random() * 0.9,
            baseAlpha: 0.22 + Math.random() * 0.68,
            twinkleSpeed: 0.55 + Math.random() * 1.9,
            twinkleOffset: Math.random() * Math.PI * 2,
            color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          });
        }

        const dustCount = isMobile() ? 22 : 42;
        for (let i = 0; i < dustCount; i += 1) {
          dust.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.18,
            vy: -0.08 - Math.random() * 0.2,
            radius: 0.8 + Math.random() * 1.7,
            alpha: 0.14 + Math.random() * 0.32,
            color: Math.random() < 0.72 ? '#D4AF7C' : '#8E6CB1',
          });
        }
      };

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seedScene();
      };

      const spawnRocket = ({
        sizeScale = 1,
        xRatio,
      }: { sizeScale?: number; xRatio?: number } = {}) => {
        if (prefersReduced) return;
        const palette =
          FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
        const startX =
          width * (xRatio !== undefined ? xRatio : 0.14 + Math.random() * 0.72);
        const targetY = height * (0.14 + Math.random() * 0.34);
        const speed = 7.4 + Math.random() * 2.4;

        rockets.push({
          x: startX,
          y: height + 10,
          vx: (Math.random() - 0.5) * 1.15,
          vy: -speed,
          targetY,
          color: palette[0],
          trail: [],
          sizeScale,
        });
      };

      const explodeRocket = (rocket: FireworkRocket) => {
        const palette =
          FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
        const baseCount = isMobile() ? 38 : 64;
        const sparkCount = Math.round(baseCount * Math.min(rocket.sizeScale, 1.35));

        for (let i = 0; i < sparkCount; i += 1) {
          const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.14;
          const speed = (1.6 + Math.random() * 3.8) * rocket.sizeScale;
          const color = palette[i % palette.length];
          sparks.push({
            x: rocket.x,
            y: rocket.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 62 + Math.random() * 44,
            radius: 1.05 + Math.random() * 1.4,
            color,
            drag: 0.968,
            gravity: 0.032 + Math.random() * 0.015,
            twinkle: Math.random() < 0.45,
            trail: [],
          });
        }

        // Delicate glowing core ring
        const innerCount = isMobile() ? 14 : 22;
        for (let i = 0; i < innerCount; i += 1) {
          const angle = (Math.PI * 2 * i) / innerCount;
          const speed = (0.75 + Math.random() * 0.65) * rocket.sizeScale;
          sparks.push({
            x: rocket.x,
            y: rocket.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 0,
            maxLife: 46 + Math.random() * 24,
            radius: 1.15,
            color: '#F8F6F1',
            drag: 0.962,
            gravity: 0.02,
            twinkle: true,
            trail: [],
          });
        }
      };

      const spawnHearts = (count = 1, boost = false) => {
        if (prefersReduced) return;
        const maxHearts = isMobile() ? 18 : 30;
        for (let i = 0; i < count; i += 1) {
          if (hearts.length >= maxHearts) break;
          hearts.push({
            x: width * (0.08 + Math.random() * 0.84),
            y: height + 18 + Math.random() * (boost ? 110 : 20),
            vy: (boost ? 0.85 : 0.45) + Math.random() * (boost ? 0.7 : 0.35),
            size: (boost ? 11 : 9) + Math.random() * 10,
            swayPhase: Math.random() * Math.PI * 2,
            swayAmp: 12 + Math.random() * 24,
            alpha: 0,
            maxAlpha: 0.32 + Math.random() * 0.36,
            rotation: (Math.random() - 0.5) * 0.38,
            color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
            life: 0,
            maxLife: 320 + Math.random() * 220,
          });
        }
      };

      launchRocketRef.current = spawnRocket;
      spawnHeartRef.current = spawnHearts;

      resize();
      window.addEventListener('resize', resize);

      let lastFireworkTime = performance.now();
      let lastHeartTime = performance.now();

      const drawStaticFrame = () => {
        ctx.clearRect(0, 0, width, height);
        for (const s of stars) {
          ctx.globalAlpha = s.baseAlpha;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      };

      if (prefersReduced) {
        drawStaticFrame();
        return () => window.removeEventListener('resize', resize);
      }

      const render = (now: number) => {
        ctx.clearRect(0, 0, width, height);

        const activeMode = modeRef.current;

        // 1. Twinkling stars
        const t = now * 0.001;
        for (const s of stars) {
          const twinkle =
            0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
          ctx.globalAlpha = s.baseAlpha * twinkle;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Floating golden dust motes
        for (const d of dust) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -10) {
            d.y = height + 10;
            d.x = Math.random() * width;
          }
          if (d.x < -10) d.x = width + 10;
          if (d.x > width + 10) d.x = -10;

          ctx.globalAlpha = d.alpha;
          ctx.fillStyle = d.color;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // 3. Ambient fireworks scheduling (restraint in story, grand in finale)
        const fireworkInterval =
          activeMode === 'finale'
            ? 1450
            : activeMode === 'opening'
              ? 4400
              : 11500;

        if (now - lastFireworkTime > fireworkInterval) {
          lastFireworkTime = now + (Math.random() - 0.5) * 600;
          if (activeMode === 'finale') {
            const burstCount = Math.random() < 0.35 ? 2 : 1;
            for (let i = 0; i < burstCount; i += 1) {
              spawnRocket({
                sizeScale: 0.9 + Math.random() * 0.48,
                xRatio: 0.14 + Math.random() * 0.72,
              });
            }
          } else {
            spawnRocket({
              sizeScale: activeMode === 'opening' ? 0.78 : 0.65,
              xRatio: 0.12 + Math.random() * 0.76,
            });
          }
        }

        // 4. Ambient gentle floating hearts
        const heartInterval =
          activeMode === 'finale' ? 1200 : activeMode === 'opening' ? 2300 : 3800;
        if (showHeartsRef.current && now - lastHeartTime > heartInterval) {
          lastHeartTime = now;
          spawnHearts(activeMode === 'finale' ? 2 : 1, false);
        }

        // 5. Render hearts
        for (let i = hearts.length - 1; i >= 0; i -= 1) {
          const h = hearts[i];
          h.life += 1;
          h.y -= h.vy;
          const progress = h.life / h.maxLife;
          if (progress < 0.15) {
            h.alpha = h.maxAlpha * (progress / 0.15);
          } else if (progress > 0.78) {
            h.alpha = h.maxAlpha * Math.max(0, 1 - (progress - 0.78) / 0.22);
          } else {
            h.alpha = h.maxAlpha;
          }

          if (h.life >= h.maxLife || h.y < -30) {
            hearts.splice(i, 1);
            continue;
          }

          const swayX = Math.sin(h.life * 0.02 + h.swayPhase) * h.swayAmp;
          ctx.save();
          ctx.translate(h.x + swayX, h.y);
          ctx.rotate(h.rotation + Math.sin(h.life * 0.015 + h.swayPhase) * 0.09);
          ctx.globalAlpha = h.alpha;
          ctx.fillStyle = h.color;
          ctx.shadowColor = h.color;
          ctx.shadowBlur = 10;
          drawHeartPath(ctx, h.size);
          ctx.fill();
          ctx.restore();
        }

        // 6. Render firework rockets
        for (let i = rockets.length - 1; i >= 0; i -= 1) {
          const r = rockets[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 10) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy *= 0.985;

          // Glowing trail
          for (let j = 0; j < r.trail.length; j += 1) {
            const p = r.trail[j];
            const ratio = (j + 1) / r.trail.length;
            ctx.globalAlpha = ratio * 0.55;
            ctx.fillStyle = r.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.8 * ratio, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.globalAlpha = 0.95;
          ctx.fillStyle = '#F8F6F1';
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.1, 0, Math.PI * 2);
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= -1.2) {
            explodeRocket(r);
            rockets.splice(i, 1);
          }
        }

        // 7. Render firework sparks
        for (let i = sparks.length - 1; i >= 0; i -= 1) {
          const s = sparks[i];
          s.trail.push({ x: s.x, y: s.y });
          if (s.trail.length > 5) s.trail.shift();

          s.vx *= s.drag;
          s.vy *= s.drag;
          s.vy += s.gravity;
          s.x += s.vx;
          s.y += s.vy;
          s.life += 1;

          const lifeRatio = 1 - s.life / s.maxLife;
          if (lifeRatio <= 0) {
            sparks.splice(i, 1);
            continue;
          }

          const flicker = s.twinkle ? 0.65 + 0.35 * Math.sin(s.life * 0.9) : 1;

          for (let j = 0; j < s.trail.length; j += 1) {
            const p = s.trail[j];
            const tr = (j + 1) / s.trail.length;
            ctx.globalAlpha = lifeRatio * tr * 0.34;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, s.radius * 0.85 * tr, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.globalAlpha = lifeRatio * flicker * 0.95;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * Math.max(0.45, lifeRatio), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 1;
        rafId = window.requestAnimationFrame(render);
      };

      rafId = window.requestAnimationFrame(render);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
    );
  },
);

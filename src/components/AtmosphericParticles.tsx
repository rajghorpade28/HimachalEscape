import { useEffect, useRef } from 'react';
import type { ParticleVariant } from '../data/itineraryData';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  kind: 'flake' | 'bokeh' | 'bubble' | 'sparkle' | 'ember' | 'gold';
  color: string;
}

interface AtmosphericParticlesProps {
  variant: ParticleVariant;
  className?: string;
}

function createParticles(
  variant: ParticleVariant,
  w: number,
  h: number
): Particle[] {
  if (variant === 'none') return [];
  const compact = w < 640;
  const list: Particle[] = [];

  if (variant === 'hero-snow' || variant === 'alpine-blizzard') {
    const isIntense = variant === 'alpine-blizzard';
    const flakeCount = compact ? (isIntense ? 30 : 22) : isIntense ? 56 : 40;
    const bokehCount = isIntense ? 10 : 7;
    const bubbleCount = isIntense ? 14 : 10;
    const peakSparkles = variant === 'hero-snow' ? 12 : 6;

    for (let i = 0; i < flakeCount; i++) {
      const depth = 0.4 + Math.random() * 0.9;
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (0.9 + Math.random() * 1.9) * depth,
        vx: (-0.25 + Math.random() * 0.55) * depth,
        vy: (0.35 + Math.random() * (isIntense ? 0.95 : 0.7)) * depth,
        alpha: 0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        kind: 'flake',
        color: '248, 250, 252',
      });
    }

    for (let i = 0; i < bokehCount; i++) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 4 + Math.random() * 6,
        vx: -0.15 + Math.random() * 0.3,
        vy: 0.22 + Math.random() * 0.35,
        alpha: 0.14 + Math.random() * 0.18,
        phase: Math.random() * Math.PI * 2,
        kind: 'bokeh',
        color: Math.random() > 0.4 ? '186, 230, 253' : '248, 250, 252',
      });
    }

    for (let i = 0; i < bubbleCount; i++) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.8 + Math.random() * 3.4,
        vx: -0.18 + Math.random() * 0.36,
        vy: -(0.14 + Math.random() * 0.26),
        alpha: 0.18 + Math.random() * 0.25,
        phase: Math.random() * Math.PI * 2,
        kind: 'bubble',
        color: Math.random() > 0.35 ? '124, 212, 253' : '248, 250, 252',
      });
    }

    for (let i = 0; i < peakSparkles; i++) {
      list.push({
        x: Math.random() * w,
        y: h * (0.14 + Math.random() * 0.34),
        r: 1.5 + Math.random() * 2.2,
        vx: 0.04,
        vy: 0,
        alpha: 0.35 + Math.random() * 0.45,
        phase: Math.random() * Math.PI * 2,
        kind: 'sparkle',
        color: '224, 242, 254',
      });
    }
    return list;
  }

  if (variant === 'embers') {
    const count = compact ? 22 : 36;
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random() * w,
        y: h * (0.35 + Math.random() * 0.65),
        r: 1.4 + Math.random() * 2.8,
        vx: -0.3 + Math.random() * 0.6,
        vy: -(0.45 + Math.random() * 0.85),
        alpha: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        kind: 'ember',
        color: Math.random() > 0.35 ? '249, 115, 22' : '251, 191, 36',
      });
    }
    return list;
  }

  if (variant === 'golden') {
    const count = compact ? 14 : 24;
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 2 + Math.random() * 4.5,
        vx: -0.14 + Math.random() * 0.28,
        vy: -(0.08 + Math.random() * 0.18),
        alpha: 0.16 + Math.random() * 0.28,
        phase: Math.random() * Math.PI * 2,
        kind: 'gold',
        color: Math.random() > 0.4 ? '251, 191, 36' : '245, 158, 11',
      });
    }
    return list;
  }

  // 'mist'
  const count = compact ? 14 : 22;
  for (let i = 0; i < count; i++) {
    list.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2 + Math.random() * 3.5,
      vx: -0.18 + Math.random() * 0.36,
      vy: 0.08 + Math.random() * 0.18,
      alpha: 0.14 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
      kind: 'bubble',
      color: '186, 230, 253',
    });
  }
  return list;
}

/**
 * Optimized viewport-aware particle canvas supporting snow, icy bubbles,
 * drifting mountain mist, rising campfire embers, and golden ambient motes.
 */
export default function AtmosphericParticles({
  variant,
  className = '',
}: AtmosphericParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || variant === 'none') return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let isVisible = true;
    let tick = 0;
    let particles: Particle[] = [];

    const setup = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(variant, width, height);
    };

    const draw = () => {
      if (!isVisible || document.hidden) {
        animId = window.requestAnimationFrame(draw);
        return;
      }

      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (p.kind === 'sparkle') {
          const pulse = 0.25 + 0.75 * Math.abs(Math.sin(tick * 1.4 + p.phase));
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.5);
          grad.addColorStop(0, `rgba(${p.color}, ${p.alpha * pulse})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          continue;
        }

        p.x += p.vx + Math.sin(tick + p.phase) * 0.16;
        p.y += p.vy;

        if (p.vy >= 0 && p.y > height + 14) {
          p.y = -12;
          p.x = Math.random() * width;
        } else if (p.vy < 0 && p.y < -14) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }

        if (p.x > width + 14) p.x = -12;
        if (p.x < -14) p.x = width + 12;

        if (p.kind === 'bokeh' || p.kind === 'ember' || p.kind === 'gold') {
          const flicker =
            p.kind === 'ember'
              ? 0.6 + 0.4 * Math.sin(tick * 3.5 + p.phase)
              : 1;
          const rad = p.r * (p.kind === 'ember' ? 3 : 2.2);
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
          grad.addColorStop(0, `rgba(${p.color}, ${p.alpha * flicker})`);
          grad.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else if (p.kind === 'bubble') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha * 0.25})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
          ctx.fill();
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    setup();
    animId = window.requestAnimationFrame(draw);

    const resizeObserver = new ResizeObserver(() => setup());
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    return () => {
      window.cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [variant]);

  if (variant === 'none') return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}

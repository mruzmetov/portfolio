import { useEffect, useRef } from 'react';
import { useTheme } from '../../hooks/useTheme';
import { cn } from '../../lib/utils';

/*
 * Constellation foni — oddiy Canvas 2D, paketsiz (design/spec.md 5.1b).
 * - Nuqtalar: ≤767 → 28, 768–1023 → 48, ≥1024 → 72, ≥1440 → 90; kichik maydonda min(son, maydon / 14000).
 * - Chiziqlar: masofa D dan kichik bo'lsa (≥1024: 120px, aks holda 96px), alfa (1 − d/D) × k.
 *   Masofalar kvadratda solishtiriladi (sqrt'siz): alfa 8 pog'onaga bo'lingan, chegaralar d² da oldindan hisoblangan.
 * - Kursor (faqat aniq pointer): ota section'ning pointermove'i bilan, 160px radiusdagi nuqtalarga chiziq.
 * - Hayot sikli: IntersectionObserver (ko'rinmasa to'xtaydi), visibilitychange (tab yashirilsa to'xtaydi),
 *   ResizeObserver (150ms debounce), kadr chastotasi ≥1024 + aniq pointer'da 60fps, aks holda 30fps.
 * - prefers-reduced-motion: rAF ishga tushmaydi — bitta statik kadr (resize va mavzu almashganda qayta chiziladi).
 * - Ranglar CSS o'zgaruvchilardan (--particle-*) o'qiladi; mavzu almashganda qayta o'qiladi.
 */

type Particle = { x: number; y: number; vx: number; vy: number; r: number; c: 0 | 1 };

type Palette = {
  rgb: [string, string, string];
  dotAlpha: number;
  lineK: number;
  cursorK: number;
};

const LEVELS = 8;
const CURSOR_RADIUS = 160;
const FINE_QUERY = '(hover: hover) and (pointer: fine)';
const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

function baseCount(width: number): number {
  if (width >= 1440) return 90;
  if (width >= 1024) return 72;
  if (width >= 768) return 48;
  return 28;
}

function readPalette(): Palette {
  const style = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) => style.getPropertyValue(name).trim() || fallback;
  const num = (name: string, fallback: number) => {
    const value = parseFloat(read(name, String(fallback)));
    return Number.isFinite(value) ? value : fallback;
  };
  return {
    rgb: [read('--particle-1', '255 122 46'), read('--particle-2', '167 139 250'), read('--particle-3', '232 80 138')],
    dotAlpha: num('--particle-alpha', 0.6),
    lineK: num('--particle-line', 0.18),
    cursorK: num('--particle-cursor', 0.45),
  };
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function makeParticle(w: number, h: number): Particle {
  const speed = rand(3, 11); // px/s
  const angle = Math.random() * Math.PI * 2;
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r: rand(1, 2),
    c: Math.random() < 0.55 ? 0 : 1,
  };
}

type ConstellationCanvasProps = {
  /** Zichlik koeffitsienti (footer: 0.5) */
  density?: number;
  className?: string;
};

export function ConstellationCanvas({ density = 1, className }: ConstellationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  // Mavzu almashganda ranglarni qayta o'qish uchun (effekt ichidagi funksiya)
  const repaletteRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    const fineMq = window.matchMedia(FINE_QUERY);
    const reduceMq = window.matchMedia(REDUCE_QUERY);

    let palette = readPalette();
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let maxDist = 96;
    let thresholds: number[] = [];
    let cursorThresholds: number[] = [];
    let pointer: { x: number; y: number } | null = null;

    let frame = 0;
    let last = 0;
    let inView = false;
    let resizeTimer: number | undefined;

    // Chiziq buferlari: [rang 0..2][pog'ona 0..7] -> koordinatalar (x1, y1, x2, y2, ...)
    const lineBuckets: number[][][] = [0, 1, 2].map(() => Array.from({ length: LEVELS }, () => []));
    const cursorBuckets: number[][][] = [0, 1].map(() => Array.from({ length: LEVELS }, () => []));

    const computeThresholds = (dist: number) =>
      Array.from({ length: LEVELS }, (_, k) => {
        const edge = (dist * (k + 1)) / LEVELS;
        return edge * edge;
      });

    const levelOf = (d2: number, list: number[]) => {
      for (let k = 0; k < LEVELS; k += 1) if (d2 < list[k]) return k;
      return LEVELS - 1;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(nextW * dpr);
      canvas.height = Math.round(nextH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const viewport = window.innerWidth;
      maxDist = viewport >= 1024 ? 120 : 96;
      thresholds = computeThresholds(maxDist);
      cursorThresholds = computeThresholds(CURSOR_RADIUS);

      const count = Math.max(
        0,
        Math.floor(Math.min(baseCount(viewport), (nextW * nextH) / 14000) * density),
      );

      // Mavjud nuqtalarni yangi o'lchamga moslab saqlaymiz, ortig'ini olib tashlaymiz yoki qo'shamiz
      if (width > 0 && height > 0) {
        const sx = nextW / width;
        const sy = nextH / height;
        for (const p of particles) {
          p.x *= sx;
          p.y *= sy;
        }
      }
      width = nextW;
      height = nextH;
      if (particles.length > count) particles = particles.slice(0, count);
      while (particles.length < count) particles.push(makeParticle(width, height));
    };

    const step = (dt: number) => {
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        // Chetdan chiqsa — qarama-qarshi chetdan qaytadi
        if (p.x < -2) p.x = width + 2;
        else if (p.x > width + 2) p.x = -2;
        if (p.y < -2) p.y = height + 2;
        else if (p.y > height + 2) p.y = -2;
      }
    };

    const draw = (withCursor: boolean) => {
      ctx.clearRect(0, 0, width, height);
      const maxD2 = maxDist * maxDist;

      for (const color of lineBuckets) for (const bucket of color) bucket.length = 0;
      for (const color of cursorBuckets) for (const bucket of color) bucket.length = 0;

      const n = particles.length;
      for (let i = 0; i < n; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < n; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          if (dx > maxDist || dx < -maxDist) continue;
          const dy = a.y - b.y;
          if (dy > maxDist || dy < -maxDist) continue;
          const d2 = dx * dx + dy * dy;
          if (d2 >= maxD2) continue;
          const colorIndex = a.c === b.c ? a.c : 2;
          lineBuckets[colorIndex][levelOf(d2, thresholds)].push(a.x, a.y, b.x, b.y);
        }
      }

      if (withCursor && pointer) {
        const r2 = CURSOR_RADIUS * CURSOR_RADIUS;
        for (const p of particles) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= r2) continue;
          cursorBuckets[p.c][levelOf(d2, cursorThresholds)].push(pointer.x, pointer.y, p.x, p.y);
        }
      }

      ctx.lineWidth = 1;
      const strokeBuckets = (buckets: number[][][], k: number) => {
        for (let c = 0; c < buckets.length; c += 1) {
          ctx.strokeStyle = `rgb(${palette.rgb[c]})`;
          for (let level = 0; level < LEVELS; level += 1) {
            const coords = buckets[c][level];
            if (coords.length === 0) continue;
            // Pog'ona o'rtasidagi masofa uchun alfa: (1 − d/D) × k
            ctx.globalAlpha = (1 - (level + 0.5) / LEVELS) * k;
            ctx.beginPath();
            for (let q = 0; q < coords.length; q += 4) {
              ctx.moveTo(coords[q], coords[q + 1]);
              ctx.lineTo(coords[q + 2], coords[q + 3]);
            }
            ctx.stroke();
          }
        }
      };
      strokeBuckets(lineBuckets, palette.lineK);
      if (withCursor && pointer) strokeBuckets(cursorBuckets, palette.cursorK);

      ctx.globalAlpha = palette.dotAlpha;
      for (let c = 0; c < 2; c += 1) {
        ctx.fillStyle = `rgb(${palette.rgb[c]})`;
        ctx.beginPath();
        for (const p of particles) {
          if (p.c !== c) continue;
          ctx.moveTo(p.x + p.r, p.y);
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const fps = () => (window.innerWidth >= 1024 && fineMq.matches ? 60 : 30);

    const loop = (now: number) => {
      frame = window.requestAnimationFrame(loop);
      const minGap = 1000 / fps() - 2;
      if (last && now - last < minGap) return;
      const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
      last = now;
      step(dt);
      draw(true);
    };

    const shouldRun = () => inView && !document.hidden && !reduceMq.matches;

    const start = () => {
      if (frame || !shouldRun()) return;
      last = 0;
      frame = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    /** Holatga qarab: ishga tushirish, to'xtatish yoki (reduced-motion) statik kadr */
    const sync = () => {
      if (reduceMq.matches) {
        stop();
        draw(false);
        return;
      }
      if (shouldRun()) start();
      else stop();
    };

    resize();
    draw(false);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[entries.length - 1]?.isIntersecting ?? false;
        sync();
      },
      { rootMargin: '64px' },
    );
    io.observe(host);

    const ro = new ResizeObserver(() => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (!frame) draw(false);
      }, 150);
    });
    ro.observe(canvas);

    const onVisibility = () => sync();
    document.addEventListener('visibilitychange', onVisibility);
    reduceMq.addEventListener('change', sync);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !fineMq.matches) {
        pointer = null;
        return;
      }
      const rect = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    };
    const onPointerLeave = () => {
      pointer = null;
    };
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave);

    repaletteRef.current = () => {
      palette = readPalette();
      if (!frame) draw(false);
    };

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.clearTimeout(resizeTimer);
      document.removeEventListener('visibilitychange', onVisibility);
      reduceMq.removeEventListener('change', sync);
      host.removeEventListener('pointermove', onPointerMove);
      host.removeEventListener('pointerleave', onPointerLeave);
      repaletteRef.current = () => {};
      particles = [];
    };
  }, [density]);

  // Mavzu almashganda (ThemeProvider data-theme'ni layout effect'da qo'yadi) ranglarni qayta o'qiymiz
  useEffect(() => {
    repaletteRef.current();
  }, [theme]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn('constellation', className)} />;
}

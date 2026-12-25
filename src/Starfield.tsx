import { useEffect, useRef } from 'react';

/**
 * Canvas starfield with slow drift + a subtle link mesh near the pointer.
 * Theme-aware (reads --star from CSS), paused when the tab is hidden, and
 * disabled entirely under prefers-reduced-motion.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let dpr = 1;

    interface Star {
      x: number;
      y: number;
      r: number;
      a: number;
      tw: number;
      ph: number;
    }
    let stars: Star[] = [];

    const pointer = { x: -9999, y: -9999 };

    const readColor = () => {
      const cs = getComputedStyle(document.documentElement);
      return cs.getPropertyValue('--star').trim() || 'rgba(255,255,255,0.75)';
    };
    let starColor = readColor();

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(220, Math.round((w * h) / 9000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + 0.35,
        a: Math.random() * 0.6 + 0.25,
        tw: Math.random() * 0.6 + 0.2,
        ph: Math.random() * Math.PI * 2,
      }));
    };

    let raf = 0;
    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      t += 0.006;

      for (const s of stars) {
        // slow upward drift with wrap
        if (!reduced) {
          s.y -= 0.05 + s.r * 0.05;
          if (s.y < -4) {
            s.y = h + 4;
            s.x = Math.random() * w;
          }
        }
        const twinkle = reduced ? 1 : 0.65 + 0.35 * Math.sin(t * s.tw * 2 + s.ph);
        ctx.globalAlpha = s.a * twinkle;
        ctx.fillStyle = starColor;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // pointer proximity links
      if (!reduced && pointer.x > -100) {
        ctx.globalAlpha = 1;
        ctx.strokeStyle = starColor;
        for (const s of stars) {
          const dx = s.x - pointer.x;
          const dy = s.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 150 * 150) {
            const strength = 1 - Math.sqrt(d2) / 150;
            ctx.globalAlpha = strength * 0.35;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(s.x, s.y);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    // re-read the star colour when the theme flips
    const mo = new MutationObserver(() => {
      starColor = readColor();
      if (reduced) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}

export default Starfield;

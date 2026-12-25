import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';

/**
 * Hanging badge card with a rope: a pendulum you can drag and release.
 *
 * Physics: simple driven pendulum about the top anchor
 *   θ'' = -(g/L)·sin θ - c·θ'  +  pointer input while dragging
 * Rendered by rotating the whole assembly (strap + card) around its anchor,
 * so the lanyard swings with the card instead of the card spinning in place.
 *
 * A click (no drag) flips the card to its plain back face.
 */

const L = 210; // effective pendulum length in px (strap + card centre)
const G = 2600; // gravity px/s²
const DAMP = 1.15; // velocity damping
const MAX_ANGLE = (52 * Math.PI) / 180;

export function BadgeCard() {
  const { t } = useI18n();
  const b = t.badge;

  const anchorRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  // physics state kept in refs so the rAF loop never re-renders
  const theta = useRef(0.12); // radians
  const omega = useRef(0);
  const dragging = useRef(false);
  const dragStart = useRef({ x: 0, y: 0, moved: 0, t: 0 });
  const lastAngle = useRef(0);
  const lastTime = useRef(0);
  const raf = useRef(0);

  const apply = useCallback(() => {
    const el = anchorRef.current;
    if (el) el.style.transform = `rotate(${theta.current}rad)`;
  }, []);

  // pendulum loop
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let prev = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.032);
      prev = now;

      if (!dragging.current) {
        const acc = -(G / L) * Math.sin(theta.current) - DAMP * omega.current;
        omega.current += acc * dt;
        theta.current += omega.current * dt;
        if (Math.abs(theta.current) < 0.0008 && Math.abs(omega.current) < 0.002) {
          theta.current = 0;
          omega.current = 0;
        }
        apply();
      }
      raf.current = requestAnimationFrame(tick);
    };

    if (reduced) {
      theta.current = 0;
      apply();
    } else {
      raf.current = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(raf.current);
  }, [apply]);

  const anchorPoint = () => {
    const el = anchorRef.current;
    if (!el) return { x: 0, y: 0 };
    const r = el.getBoundingClientRect();
    // the rotation origin is the top-centre of the assembly
    return { x: r.left + r.width / 2, y: r.top };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    dragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY, moved: 0, t: performance.now() };
    lastAngle.current = theta.current;
    lastTime.current = performance.now();
    omega.current = 0;
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const p = anchorPoint();
    const dx = e.clientX - p.x;
    const dy = Math.max(24, e.clientY - p.y);
    const ang = Math.atan2(dx, dy);
    const clamped = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, ang));

    const now = performance.now();
    const dt = Math.max((now - lastTime.current) / 1000, 0.001);
    omega.current = (clamped - lastAngle.current) / dt;
    lastAngle.current = clamped;
    lastTime.current = now;

    theta.current = clamped;
    apply();

    dragStart.current.moved = Math.max(
      dragStart.current.moved,
      Math.hypot(e.clientX - dragStart.current.x, e.clientY - dragStart.current.y),
    );
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    // a click (barely moved) flips the card; a drag lets it swing
    if (dragStart.current.moved < 6) {
      omega.current = 0;
      setFlipped((f) => !f);
    } else {
      // clamp the throw so a hard flick does not spin wildly
      omega.current = Math.max(-6, Math.min(6, omega.current));
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlipped((f) => !f);
    }
    if (e.key === 'ArrowLeft') {
      omega.current -= 1.6;
    }
    if (e.key === 'ArrowRight') {
      omega.current += 1.6;
    }
  };

  return (
    <div className="relative mx-auto w-[290px] select-none sm:w-[320px]">
      {/* anchor clamp */}
      <div className="mx-auto mb-[-2px] flex w-full justify-center">
        <span className="h-2.5 w-2.5 rounded-full border border-line-strong bg-surface-solid shadow-sm" />
      </div>

      <div
        ref={anchorRef}
        className="badge-anchor origin-top"
        role="button"
        tabIndex={0}
        aria-label={b.flipAria}
        aria-pressed={flipped}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
      >
        {/* lanyard — a single flat ribbon, centred on the card's punched hole */}
        <div className="relative mx-auto flex h-[76px] w-full justify-center">
          <svg width="30" height="76" viewBox="0 0 30 76" aria-hidden="true" className="overflow-visible">
            <defs>
              <linearGradient id="strap" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#141c2e" />
                <stop offset="45%" stopColor="#33415c" />
                <stop offset="100%" stopColor="#141c2e" />
              </linearGradient>
            </defs>
            {/* ribbon, 18px wide, straight down the centre line */}
            <rect x="6" y="0" width="18" height="64" rx="2" fill="url(#strap)" />
            <line x1="8.5" y1="2" x2="8.5" y2="62" stroke="rgba(255,255,255,0.16)" strokeWidth="0.7" />
            <line x1="21.5" y1="2" x2="21.5" y2="62" stroke="rgba(0,0,0,0.4)" strokeWidth="0.7" />
            {/* metal clip — runs down into the card's punched hole */}
            <rect x="9" y="58" width="12" height="24" rx="2.5" fill="#c9cfdb" stroke="#7f8899" strokeWidth="0.8" />
            <circle cx="15" cy="68" r="2" fill="#2b3344" />
          </svg>
        </div>

        {/* the card itself (3D flip container) */}
        <div className="relative -mt-4 h-[400px] w-full [perspective:1200px]">
          <div className="badge-flip" data-flipped={flipped}>
            {/* ---------- FRONT ---------- */}
            <div className="badge-face badge-paper shadow-[0_30px_60px_-28px_rgba(0,0,0,0.65)]">
              <div className="dotgrid-paper absolute inset-0 opacity-40" aria-hidden="true" />

              {/* punched slot, right under the clip */}
              <div className="absolute left-1/2 top-2 z-10 h-3 w-7 -translate-x-1/2 rounded-full bg-[#0c1018] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]" aria-hidden="true" />

              <div className="relative flex h-full flex-col p-5 pt-8">
                {/* header row */}
                <div className="flex items-start justify-between">
                  <span className="rounded-[3px] border border-black/70 px-2 py-0.5 font-mono text-[9px] font-bold tracking-[0.16em] text-[#14161c]">
                    {b.junior}
                  </span>
                  <span className="text-right font-mono text-[9px] leading-tight tracking-[0.12em] text-black/65">
                    SMK · TKJ
                  </span>
                </div>

                {/* role */}
                <h3 className="badge-condensed mt-4 text-[38px] text-[#14161c]">{b.role}</h3>

                {/* portrait */}
                <div className="relative mt-1 flex-1 overflow-hidden rounded-lg border border-black/20 bg-[#dfe6f2]">
                  <img
                    src="/portrait.png"
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-top [filter:grayscale(0.35)_contrast(1.08)_sepia(0.12)]"
                    draggable={false}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_35%,rgba(20,16,8,0.28)_100%)]" />
                  {/* name plate */}
                  <div className="absolute inset-x-0 bottom-0 border-t border-black/15 bg-[#f6f1e6] px-2.5 py-1.5">
                    <p className="badge-condensed text-[20px] text-[#14161c]">{b.name}</p>
                  </div>
                </div>

                {/* school line */}
                <p className="mt-2.5 font-mono text-[9.5px] font-semibold leading-snug tracking-[0.09em] text-black/80">
                  {b.school}
                </p>

                {/* footer row */}
                <div className="mt-2 flex items-center justify-between border-t border-black/15 pt-2">
                  <span className="font-mono text-[8px] tracking-[0.16em] text-black/60">{b.foot}</span>
                  <span className="font-mono text-[8px] tracking-[0.14em] text-black/45">ID · 2026</span>
                </div>
              </div>
            </div>

            {/* ---------- BACK — plain paper, QR area left empty per brief ---------- */}
            <div className="badge-face badge-back badge-paper shadow-[0_30px_60px_-28px_rgba(0,0,0,0.65)]">
              <div className="dotgrid-paper absolute inset-0 opacity-25" aria-hidden="true" />
              <div className="absolute left-1/2 top-2 z-10 h-3 w-7 -translate-x-1/2 rounded-full bg-[#0c1018] shadow-[inset_0_1px_2px_rgba(0,0,0,0.8)]" aria-hidden="true" />
              <div className="relative flex h-full flex-col items-center p-6 pt-10">
                <span className="font-mono text-[8px] tracking-[0.2em] text-black/40">{b.foot}</span>
                <p className="mt-1 font-mono text-[9px] tracking-[0.14em] text-black/35">
                  {b.name}
                </p>
                {/* reserved plain area — no QR yet */}
                <div className="mt-5 flex w-full flex-1 items-center justify-center">
                  {/* intentionally blank paper area — QR reserved for later */}
                  <div className="h-full w-full max-h-[210px] rounded-lg border border-black/10 bg-[rgba(255,255,255,0.22)]" />
                </div>
                <p className="mt-4 font-mono text-[8px] tracking-[0.08em] text-black/35">{b.backHint}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center font-mono text-[10px] tracking-wide text-muted">{b.hint}</p>
    </div>
  );
}

export default BadgeCard;

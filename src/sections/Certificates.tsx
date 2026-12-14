import { useCallback, useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';

/**
 * Certificate gallery. Cards are the real certificate images; clicking one opens
 * a lightbox. The verification link points at Dicoding's public page, so the
 * claim is checkable by anyone reading the site.
 */
export function Certificates() {
  const { t } = useI18n();
  const c = t.certificates;
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpenIdx(null), []);

  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [openIdx, close]);

  const active = openIdx === null ? null : c.items[openIdx];

  return (
    <section id="certificates" className="scroll-mt-20 border-t border-line py-24">
      <div className="container-x">
        <Reveal>
          <span className="mono-label">{c.label}</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {c.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{c.sub}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {c.items.map((cert, i) => (
            <Reveal key={cert.code} delay={i * 80}>
              <article className="card card-lift flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenIdx(i)}
                  aria-label={`${c.open}: ${cert.title}`}
                  className="group relative block w-full overflow-hidden border-b border-line bg-surface-2"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    width={1400}
                    height={990}
                    loading="lazy"
                    className="aspect-[1400/990] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-semibold leading-snug text-ink">
                    {cert.title}
                  </h3>

                  <dl className="mt-4 space-y-1.5 font-mono text-[11px] text-muted">
                    <div className="flex justify-between gap-3">
                      <dt>{c.issued}</dt>
                      <dd className="text-ink">{cert.issued}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>{c.validUntil}</dt>
                      <dd className="text-ink">{cert.validUntil}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt>ID</dt>
                      <dd className="text-ink">{cert.code}</dd>
                    </div>
                  </dl>

                  <a
                    href={`https://www.dicoding.com/certificates/${cert.code}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${c.verify}: ${cert.title}`}
                    className="mt-auto pt-4 font-mono text-[11px] text-ink underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
                  >
                    {c.verify} ↗
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="relative w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={active.image}
              alt={active.title}
              width={1400}
              height={990}
              className="w-full rounded-xl border border-line shadow-2xl"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-white/80">
                {active.issuer} · {active.code}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="rounded-md border border-white/40 bg-white/15 px-3.5 py-2 font-mono text-xs font-semibold text-white transition-colors hover:bg-white/25"
              >
                {c.close} (Esc)
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certificates;

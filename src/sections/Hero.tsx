import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';

export function Hero() {
  const { t } = useI18n();
  const roles = t.hero.roles;
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState('');
  const [del, setDel] = useState(false);

  useEffect(() => {
    setTxt('');
    setDel(false);
    setI(0);
  }, [roles]);

  useEffect(() => {
    const full = roles[i % roles.length];
    if (!full) return;
    let id: number;

    if (!del) {
      if (txt.length < full.length) {
        id = window.setTimeout(() => setTxt(full.slice(0, txt.length + 1)), 55);
      } else {
        id = window.setTimeout(() => setDel(true), 1600);
      }
    } else {
      if (txt.length > 0) {
        id = window.setTimeout(() => setTxt(full.slice(0, txt.length - 1)), 28);
      } else {
        setDel(false);
        setI((v) => (v + 1) % roles.length);
      }
    }
    return () => window.clearTimeout(id);
  }, [txt, del, i, roles]);

  const go = (id: string) => () =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section id="top" className="relative overflow-hidden pb-20 pt-28 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10 grid-bg opacity-[0.5]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute left-1/2 top-20 -z-10 h-[380px] w-[760px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: 'var(--glow)' }}
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="mx-auto max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[11px] text-muted">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            {t.hero.status}
          </span>

          <h1 className="mt-5 font-display text-[2.6rem] font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
            <span className="sheen">Ahmad Daffa</span>
          </h1>

          <p className="mt-4 max-w-2xl font-display text-lg font-medium leading-snug text-muted sm:text-2xl">
            {t.hero.headline}
          </p>

          <p className="mt-5 font-mono text-sm text-accent sm:text-base" aria-live="polite">
            <span className="text-muted">&gt; </span>
            {txt}
            <span className="ml-1 inline-block h-[1em] w-[2px] translate-y-[2px] animate-blink bg-accent align-middle" />
          </p>

          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-muted sm:text-base">
            {t.hero.bio}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={go('certificates')}
              className="rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {t.hero.primaryCta} →
            </button>
            <button
              type="button"
              onClick={go('contact')}
              className="rounded-lg border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/50"
            >
              {t.hero.secondaryCta}
            </button>
            <a
              href="https://github.com/uwong241"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1 font-mono text-[12px] text-ink underline decoration-accent/50 underline-offset-4 transition-colors hover:decoration-accent"
            >
              github.com/uwong241 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

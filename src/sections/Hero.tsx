import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import BadgeCard from './BadgeCard';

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
        id = window.setTimeout(() => setDel(true), 1700);
      }
    } else {
      if (txt.length > 0) {
        id = window.setTimeout(() => setTxt(full.slice(0, txt.length - 1)), 26);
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
    <section id="home" className="relative overflow-hidden pb-16 pt-24 sm:pt-32">
      {/* aurora */}
      <div
        className="pointer-events-none absolute -left-24 top-24 -z-10 h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{ background: 'var(--glow)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 bottom-0 -z-10 h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{ background: 'var(--glow)' }}
        aria-hidden="true"
      />

      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* copy */}
          <div className="lg:col-span-7">
            <p className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              <span className="sheen">{t.hero.eyebrow}</span>
            </p>
            <h1 className="mt-1 font-display text-[3rem] font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-[4.6rem]">
              {t.hero.title}
            </h1>

            <p className="mt-4 font-mono text-sm text-accent-2 sm:text-base" aria-live="polite">
              <span className="text-muted">&gt; </span>
              {txt}
              <span className="ml-1 inline-block h-[1em] w-[2px] translate-y-[2px] animate-blink bg-accent-2 align-middle" />
            </p>

            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
              {t.hero.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={go('certificates')}
                className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-[0_10px_30px_-14px_var(--glow)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {t.hero.primaryCta} →
              </button>
              <button
                type="button"
                onClick={go('contact')}
                className="glass-soft rounded-xl px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/50"
              >
                {t.hero.secondaryCta}
              </button>
            </div>

            <div className="mt-10">
              <p className="mono-label">{t.hero.findMe}</p>
              <div className="mt-2 flex items-center gap-2">
                <a
                  href="https://github.com/uwong241"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="glass-soft grid h-10 w-10 place-items-center text-muted transition-colors hover:text-ink"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    go('contact')();
                  }}
                  aria-label={t.nav.contact}
                  className="glass-soft grid h-10 w-10 place-items-center text-muted transition-colors hover:text-ink"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m4 7 8 6 8-6" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* hanging badge */}
          <div className="lg:col-span-5">
            <BadgeCard />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

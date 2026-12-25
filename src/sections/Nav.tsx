import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import { useTheme } from '../useTheme';

export function Nav() {
  const { locale, setLocale, t } = useI18n();
  const { theme, toggle } = useTheme();
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // scroll-spy + shrink on scroll
  useEffect(() => {
    const ids = ['home', 'about', 'skills', 'certificates', 'contact'];
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const y = window.scrollY + window.innerHeight * 0.35;
      let cur = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const items: { id: string; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'skills', label: t.nav.skills },
    { id: 'certificates', label: t.nav.certs },
    { id: 'contact', label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:pt-4">
      <nav
        className={[
          'glass flex items-center gap-1 rounded-full px-2 py-1.5 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.6)] transition-all duration-300',
          scrolled ? 'scale-[0.98]' : 'scale-100',
        ].join(' ')}
      >
        {/* brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="hidden items-center gap-1 rounded-full px-3 py-1.5 font-mono text-[12px] font-semibold text-ink sm:flex"
        >
          ahmad daffa
          <span className="font-normal text-muted">~/infra</span>
        </a>

        {/* links — hidden on small screens where the pill cannot fit */}
        <div className="hidden items-center md:flex">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              onClick={go(it.id)}
              aria-current={active === it.id ? 'true' : undefined}
              className={[
                'rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors',
                active === it.id
                  ? 'bg-surface-2 text-ink'
                  : 'text-muted hover:text-ink',
              ].join(' ')}
            >
              {it.label}
            </a>
          ))}
        </div>

        <span className="mx-1 hidden h-5 w-px bg-line-strong md:block" aria-hidden="true" />

        {/* controls */}
        <div className="flex items-center gap-1">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-full border border-line p-0.5 font-mono text-[10.5px]"
          >
            {(['en', 'id'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={[
                  'rounded-full px-2 py-1 uppercase transition-colors',
                  locale === l ? 'bg-accent font-semibold text-accent-ink' : 'text-muted hover:text-ink',
                ].join(' ')}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-8 w-8 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
          >
            {theme === 'dark' ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            onClick={go('contact')}
            className="hidden rounded-full bg-accent px-4 py-2 text-[12px] font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:inline-block"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Nav;

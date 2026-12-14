import { useI18n } from '../i18n';
import { useTheme } from '../useTheme';

export function Nav() {
  const { locale, setLocale, t } = useI18n();
  const { theme, toggle } = useTheme();

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <nav className="container-x flex h-16 items-center justify-between gap-4">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-mono text-sm text-ink"
        >
          <span className="font-semibold">ahmad daffa</span>
          <span className="text-muted"> ~/infra</span>
        </a>

        <div className="hidden items-center gap-6 font-mono text-[13px] text-muted md:flex">
          <a href="#about" onClick={go('about')} className="transition-colors hover:text-ink">
            {t.nav.about}
          </a>
          <a href="#expertise" onClick={go('expertise')} className="transition-colors hover:text-ink">
            {t.nav.expertise}
          </a>
          <a href="#homelab" onClick={go('homelab')} className="transition-colors hover:text-ink">
            {t.nav.homelab}
          </a>
          <a href="#certificates" onClick={go('certificates')} className="transition-colors hover:text-ink">
            {t.nav.certificates}
          </a>
          <a href="#contact" onClick={go('contact')} className="transition-colors hover:text-ink">
            {t.nav.contact}
          </a>
        </div>

        <div className="flex items-center gap-2">
          {/* language switch — top-left area, EN default */}
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-md border border-line bg-surface p-0.5 font-mono text-[11px]"
          >
            {(['en', 'id'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLocale(l)}
                aria-pressed={locale === l}
                className={[
                  'rounded px-2 py-1 uppercase tracking-wide transition-colors',
                  locale === l ? 'bg-accent text-accent-ink font-semibold' : 'text-muted hover:text-ink',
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
            className="grid h-8 w-8 place-items-center rounded-md border border-line bg-surface text-muted transition-colors hover:text-ink"
          >
            {theme === 'dark' ? (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>

          <a
            href="#contact"
            onClick={go('contact')}
            className="hidden rounded-md bg-accent px-3.5 py-2 font-mono text-[12px] font-semibold text-accent-ink transition-opacity hover:opacity-90 sm:inline-block"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>
    </header>
  );
}

export default Nav;

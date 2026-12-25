import { useI18n } from '../i18n';

export function Footer() {
  const { t } = useI18n();
  const f = t.footer;
  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-line py-12">
      <div className="container-x">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <p className="font-mono text-sm font-semibold text-ink">
              &gt;_ ahmad daffa
              <span className="font-normal text-muted"> ~/infra</span>
            </p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-muted">{f.blurb}</p>
          </div>

          <div>
            <p className="mono-label">{f.navTitle}</p>
            <ul className="mt-3 space-y-2 text-[13px] text-muted">
              <li>
                <a href="#home" onClick={go('home')} className="hover:text-ink">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#about" onClick={go('about')} className="hover:text-ink">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#skills" onClick={go('skills')} className="hover:text-ink">
                  {t.nav.skills}
                </a>
              </li>
              <li>
                <a href="#certificates" onClick={go('certificates')} className="hover:text-ink">
                  {t.nav.certs}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="mono-label">{f.connectTitle}</p>
            <div className="mt-3 flex gap-2">
              <a
                href="https://github.com/uwong241"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="glass-soft grid h-9 w-9 place-items-center text-muted hover:text-ink"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={go('contact')}
                aria-label={t.nav.contact}
                className="glass-soft grid h-9 w-9 place-items-center text-muted hover:text-ink"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2.5" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 sm:flex-row">
          <p className="font-mono text-[11px] text-muted">
            © {new Date().getFullYear()} Ahmad Daffa · {f.rights}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="glass-soft px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:text-ink"
          >
            {f.top} ↑
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

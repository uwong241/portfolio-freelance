import { useI18n } from '../i18n';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} Ahmad Daffa · {t.footer.rights}
        </p>
        <p className="font-mono text-[11px] text-muted">{t.footer.built}</p>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="rounded-md border border-line px-3 py-1.5 font-mono text-[11px] text-muted transition-colors hover:text-ink"
        >
          {t.footer.top} ↑
        </button>
      </div>
    </footer>
  );
}

export default Footer;

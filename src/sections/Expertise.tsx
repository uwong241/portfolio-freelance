import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';

export function Expertise() {
  const { t } = useI18n();

  return (
    <section id="expertise" className="scroll-mt-20 border-t border-line bg-surface/40 py-24">
      <div className="container-x">
        <Reveal>
          <span className="mono-label">{t.expertise.label}</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.expertise.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{t.expertise.sub}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.expertise.items.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 70}>
              <article className="card card-lift flex h-full flex-col p-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-muted">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{item.body}</p>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${item.title} stack`}>
                  {item.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Expertise;

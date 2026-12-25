import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';

export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <Reveal>
          <span className="mono-label">{t.about.label}</span>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.about.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 md:grid-cols-12">
          {/* portrait */}
          <Reveal className="md:col-span-4" delay={80}>
            <div className="glass relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden !rounded-2xl p-0">
              <img
                src="/portrait.png"
                alt={t.about.portraitAlt}
                width={547}
                height={1098}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-4 pt-12">
                <p className="font-mono text-xs font-semibold text-white">{t.about.portraitCaption}</p>
              </div>
            </div>
          </Reveal>

          {/* narrative */}
          <div className="md:col-span-8">
            <Reveal delay={140}>
              <div className="space-y-4 text-[15px] leading-relaxed text-muted">
                {t.about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <blockquote className="glass-soft mt-6 border-l-2 border-l-accent/70 p-4 text-[15px] italic leading-relaxed text-ink">
                {t.about.quote}
              </blockquote>

              <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {t.about.facts.map((f) => (
                  <div key={f.k} className="glass-soft p-3.5">
                    <dt className="mono-label">{f.k}</dt>
                    <dd className="mt-1 text-[13px] text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* stats strip */}
        <Reveal delay={180}>
          <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {t.stats.map((s) => (
              <div key={s.label} className="glass card-lift flex items-baseline gap-4 p-5">
                <span className="font-display text-4xl font-bold tracking-tight text-ink">{s.value}</span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                    {s.label}
                  </span>
                  <span className="block text-[12px] text-muted">{s.note}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default About;

import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';

/**
 * About section: narrative + a single clean portrait.
 * The hover-reveal character layer that used to sit on top of the photo was
 * removed — it read as noise and carried a copyright risk.
 */
export function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="scroll-mt-20 border-t border-line py-24">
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
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[300px] overflow-hidden rounded-2xl border border-line bg-surface">
              <img
                src="/portrait.png"
                alt={t.about.portraitAlt}
                width={547}
                height={1098}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-12">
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

              <blockquote className="mt-6 border-l-2 border-accent/60 pl-4 text-[15px] italic leading-relaxed text-ink">
                {t.about.quote}
              </blockquote>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-4">
                {t.about.facts.map((f) => (
                  <div key={f.k}>
                    <dt className="mono-label">{f.k}</dt>
                    <dd className="mt-1 text-sm text-ink">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';

/**
 * Skills & Capabilities — replaces the old Expertise section.
 * Honest tiers instead of fake percentages: a written level plus a 5-dot
 * "focus now" meter, which is the only quantitative thing the owner can
 * actually back up (where his attention is, not how good he is).
 */
export function Skills() {
  const { t } = useI18n();
  const s = t.skills;

  return (
    <section id="skills" className="relative scroll-mt-24 py-24">
      <div className="container-x">
        <Reveal>
          <span className="mono-label">{s.label}</span>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            {s.heading}
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{s.sub}</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {s.items.map((cat, idx) => (
            <Reveal key={cat.category} delay={idx * 70}>
              <article className="glass card-lift flex h-full flex-col p-5">
                <header className="flex items-start justify-between gap-3 border-b border-line pb-3">
                  <h3 className="font-display text-[17px] font-semibold leading-snug text-ink">
                    {cat.category}
                  </h3>
                  <span className="shrink-0 rounded-full border border-line px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-muted">
                    {cat.tier}
                  </span>
                </header>

                <ul className="mt-4 flex flex-1 flex-wrap content-start gap-1.5" aria-label={cat.category}>
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-line bg-surface-2 px-2 py-1 font-mono text-[10.5px] text-muted transition-colors hover:border-accent/50 hover:text-ink"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex items-center justify-between border-t border-line pt-3">
                  <span className="mono-label">{s.focusLabel}</span>
                  <span className="flex items-center gap-1" aria-label={`${s.focusLabel}: ${cat.focus}/5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        aria-hidden="true"
                        className={[
                          'block h-1.5 w-1.5 rounded-full border',
                          i < cat.focus
                            ? 'border-accent bg-accent'
                            : 'border-line-strong bg-transparent',
                        ].join(' ')}
                      />
                    ))}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

import { useState, type FormEvent } from 'react';
import { useI18n } from '../i18n';
import { Reveal } from '../Reveal';

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY ?? '';

export function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setState('sending');
    setError('');

    if (!WEB3FORMS_KEY) {
      setError(c.notConfigured);
      setState('idle');
      return;
    }

    try {
      // FormData keeps this a "simple" request: no CORS preflight, which
      // Web3Forms does not answer for JSON posts.
      const fd = new FormData();
      fd.append('access_key', WEB3FORMS_KEY);
      fd.append('name', form.name);
      fd.append('email', form.email);
      fd.append('message', form.message);
      fd.append('from_name', 'Portfolio contact form');
      fd.append('subject', `New message from ${form.name} via portfolio`);
      fd.append('botcheck', '');

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        setState('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setError(data.message ? `${c.error} (${data.message})` : c.error);
        setState('idle');
      }
    } catch {
      setError(c.networkError);
      setState('idle');
    }
  };

  const field =
    'w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent/70 focus:outline-none';

  return (
    <section id="contact" className="scroll-mt-20 border-t border-line bg-surface/40 py-24">
      <div className="container-x">
        <Reveal>
          <div className="mx-auto max-w-xl text-center">
            <span className="mono-label">{c.label}</span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              {c.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">{c.sub}</p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <div className="mx-auto mt-10 max-w-xl">
            {state === 'sent' ? (
              <div className="card p-8 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-500">
                  ✓
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold">{c.successTitle}</h3>
                <p className="mt-2 text-sm text-muted">{c.successBody}</p>
                <button
                  type="button"
                  onClick={() => setState('idle')}
                  className="mt-6 rounded-lg border border-line px-4 py-2 font-mono text-xs text-muted transition-colors hover:text-ink"
                >
                  {c.again}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="card space-y-5 p-6 sm:p-8" noValidate>
                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-center text-xs text-rose-500"
                  >
                    {error}
                  </p>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="field-label">{c.name}</span>
                    <input
                      className={`${field} mt-1.5`}
                      placeholder={c.namePh}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      autoComplete="name"
                      required
                    />
                  </label>
                  <label className="block">
                    <span className="field-label">{c.email}</span>
                    <input
                      type="email"
                      className={`${field} mt-1.5`}
                      placeholder={c.emailPh}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      autoComplete="email"
                      required
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="field-label">{c.message}</span>
                  <textarea
                    className={`${field} mt-1.5 min-h-[130px] resize-y`}
                    placeholder={c.messagePh}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </label>

                <button
                  type="submit"
                  disabled={state === 'sending'}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {state === 'sending' ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-accent-ink border-t-transparent" />
                      {c.sending}
                    </>
                  ) : (
                    `${c.send} →`
                  )}
                </button>

                <p className="text-center font-mono text-[11px] text-muted">
                  {c.direct}{' '}
                  <a
                    href="https://github.com/uwong241"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-accent/50 underline-offset-4 hover:decoration-accent"
                  >
                    github.com/uwong241 ↗
                  </a>
                </p>

                <p className="text-center font-mono text-[10px] text-muted/80">{c.privacy}</p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;

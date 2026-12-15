# Portfolio — Ahmad Daffa

Personal freelance portfolio. React 18 + Vite + TypeScript + Tailwind CSS, deployed as a
static site on Cloudflare Pages from GitHub (`uwong241/portfolio-freelance`).

## Features

- **Dual language (EN default)** — segmented `EN | ID` switch in the header, persisted in
  `localStorage`, updates `<html lang>`, `<title>` and meta description. Every string lives in
  `src/content.ts`.
- **Dual theme** — dark (default) / light, persisted, applied before first paint by an inline
  script in `index.html` so there is no flash.
- **Hover-reveal character layer** — the portrait in About has a second layer (Sensei, Blue
  Archive) masked to a 115 px circle that follows the pointer, plus an idle blink every 7 s.
  Ported from the CSS pattern on `alfari.my.id`.
- **Certificates** — the three Dicoding certificates as real document images with a lightbox
  (Esc to close) and a per-card verification link to `dicoding.com/certificates/<code>`.
- **Contact form** — Web3Forms, client-side only. Needs `VITE_WEB3FORMS_KEY` (see below).
- **A11y** — skip link, semantic landmarks, visible focus rings, `prefers-reduced-motion`
  honoured, 44 px touch targets, no horizontal overflow at 390 / 768 / 1440.
- **No fabricated credentials** — no skill percentages, no invented metrics, no testimonials.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build  → dist/
npm run preview
```

## Contact form (Web3Forms)

The access key is a **public client-side key** — it is sent from the browser and visible in the
network tab either way. `src/config.ts` reads `VITE_WEB3FORMS_KEY` from the build environment and
falls back to the committed key, so the form works without any extra setup.

To use your own key (or rotate it):

1. Get a key at https://web3forms.com (email only, free).
2. Locally: copy `.env.example` to `.env` and fill `VITE_WEB3FORMS_KEY=…`.
3. On Cloudflare Pages: **Settings → Variables and secrets → Add**,
   name `VITE_WEB3FORMS_KEY`, type *Secret* or *Plaintext*, environment *Production* (and
   *Preview* if you use it) — then **retry/redeploy**. Variables only apply to new builds.

If no key is present at all, the form says so explicitly instead of pretending to succeed.

> Web3Forms rejects server-side `curl` tests — verify the form in a real browser.

## Deploy — Cloudflare Pages

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 20+ |

Pushes to `main` trigger a rebuild. Add the custom domain in the Cloudflare dashboard — DNS
and TLS are managed there, not in this repo.

## Project layout

```
src/
  content.ts        all copy, both languages, typed (Dict)
  i18n.tsx          locale context + persistence
  useTheme.ts       dark/light + persistence
  Reveal.tsx        bidirectional IntersectionObserver reveal
  sections/
    Nav.tsx         header: brand, anchors, EN|ID, theme, CTA
    Hero.tsx        name, tagline, role typewriter, CTAs, GitHub
    About.tsx       narrative + portrait with hover-reveal layer
    Expertise.tsx   5 capability cards (no fake skill bars)
    Certificates.tsx  gallery + lightbox
    Contact.tsx     Web3Forms form + states
    Footer.tsx
public/
  portrait.png      cutout portrait (transparent, 547×1098)
  sensei.png        character layer (transparent, 1068×1100)
  certs/            three certificate images, WebP 1400×990 (~70 KB each)
```

## Editing content

Everything editable is in `src/content.ts` — one object per locale. To add a project, append to
`projects.items` (typed as `ProjectItem`); the Work section renders it automatically once items
exist.

## Credits

- Character art: Sensei, Blue Archive — fanart from Safebooru (post 4192257). Personal,
  non-commercial use; credit the artist if the piece is reused publicly. Replace with original
  art before taking paid work, or keep it clearly as a fan tribute.
- Portrait: processed from the owner's own photo (background removed, colour decontaminated).

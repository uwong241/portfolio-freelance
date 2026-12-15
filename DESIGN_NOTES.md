# DESIGN NOTES

## 1. Direction

Silver-leaning-white on gunmetal. The brief asked for a silver accent that tends toward white,
dual-mode, and a character reveal borrowed from `alfari.my.id` — using a full-body anime
character image supplied by the owner, not Spider-Man.

Two references, split by job:

| Source | What was taken |
|---|---|
| `alfari.my.id` | hover-reveal character layer (mask circle + idle blink), terminal-flavoured nav, card lift |
| `profile.sainzcloud.my.id` | pure monochrome, Space Grotesk display, mono metadata (`</>`, `sudo`, `10101`) |

Rejected: starfield particles (noise, not identity), Spotify embed (nothing to embed), comment
wall (needs a backend and moderation), blue accent (brief says silver).

## 2. Palette

| Token | Dark | Light |
|---|---|---|
| `--bg` | `#08090c` | `#f6f7f9` |
| `--surface` | `#0f1116` | `#ffffff` |
| `--surface-2` | `#161922` | `#eef0f4` |
| `--line` | `#232734` | `#d9dde5` |
| `--ink` | `#e8ebf1` | `#101216` |
| `--muted` | `#98a1b3` | `#5c6472` |
| `--accent` | `#c9d1de` | `#6b7280` |
| `--accent-ink` | `#0b0d11` | `#0b0d11` |

Accent is used only for: primary button fill, focus ring, active language segment, the typewriter
line, underline decoration on links, and the idle glow. Everything else is ink or muted.
Green appears in exactly one place — the status dot — and is treated as state, not brand.

Light mode is not a washed-out inversion: `--accent` drops to `#6b7280` because `#c9d1de` would
fail contrast on white.

## 3. Type

| Role | Family | Notes |
|---|---|---|
| Display | Space Grotesk 500–700 | name, section headings, card titles |
| Body | Inter 300–600 | paragraphs, buttons |
| Mono | JetBrains Mono 400–600 | nav, labels, badges, terminal line, tags |

Scale: h1 `2.6rem → 4.5rem`, h2 `1.875rem → 2.25rem`, body `0.9375rem`, mono-label `0.72rem`
with `0.14em` tracking. No trailing periods on headings. Paragraph width capped near 65ch.

## 4. Spacing & layout

- Container `1180px`, page gutter `1.25rem`.
- Sections `py-24` (96px), heading → content gap `2.5rem–3rem`.
- 8px base unit; card padding `1.5rem`; grid gap `1rem` (cards) / `2.5rem` (columns).
- Radius: `14px` cards, `8px` buttons/inputs, `999px` pills.

## 5. Motion

| Effect | Duration | Trigger |
|---|---|---|
| Section reveal (fade + 24px rise) | 500ms | IntersectionObserver, bidirectional |
| Card lift | 250ms `cubic-bezier(.16,1,.3,1)` | hover |
| Character reveal | 180ms opacity | hover, mask circle 90px at `--mx/--my` |
| Idle character blink | 7s loop (6s mobile) | in view, no hover |
| Typewriter | 55ms/char, 28ms delete, 1.6s hold | always |
| Sheen on name | 9s linear | always |

`prefers-reduced-motion: reduce` collapses every animation and transition to ~0ms and removes the
character layer entirely (it is decorative, not content).

## 6. Components

- `card` — surface + 1px line + 14px radius. `card-lift` adds translateY(-3px) and a soft glow
  border on hover.
- Inputs — 1px line, accent border on focus, visible focus ring, labels above in `.field-label`
  (full-ink so they clear AA; `.mono-label` is muted and used only for eyebrows/metadata).
- Buttons — one primary per view (accent fill), one secondary (line + surface).

## 7. Responsive

Mobile-first. Breakpoints: `sm 640`, `md 768`, `lg 1024`. Verified at 390 / 768 / 1440.
No horizontal scroll. About collapses to a single column at `md`; nav links hide below `md` and
the CTA hides below `sm` (the language and theme switches stay reachable at every width).

## 8. Accessibility

- One `<h1>` (the name). Sections use `<h2>`, cards `<h3>`.
- Skip link to `#about`.
- `aria-pressed` on language segments, `aria-label` on the theme button, `aria-live` on the
  typewriter line, `aria-hidden` on the character layer and decorative SVG.

- Contrast: ink and muted both clear 4.5:1 on their backgrounds in both themes.

## 9. Content rules

- No skill percentages, no invented metrics, no testimonials, no fabricated client work.
- Student status is stated plainly (badge in hero), not hidden.
- Projects section ships empty and says so; it fills in when items are added to `content.ts`.
- Certificates are shown as the real document images plus a **verify link** to Dicoding's public
  page, so a reader can check each one themselves. The three codes were checked with HTTP 200
  and their course titles match; the holder name is not in the static HTML (the page renders it
  client-side), so the card does not claim more than the link can prove.

## 10. Performance

- Single JS bundle (~77 KB gzip), one CSS file (~5 KB gzip), no animation library.
- Portrait and character are PNG with alpha (WebP would be smaller; kept PNG for edge fidelity
  on the cutout). Both `loading="lazy"`; dimensions set to avoid layout shift.
- Fonts via Google Fonts with `display=swap` and `preconnect`.

## 11. Known trade-offs

- The portrait source was 339×736, upscaled 3×. Soft at full size; acceptable in the 300px card.
- The character PNG is registered to the same 547×1098 canvas as the portrait and scaled so the
  anime head matches the photo's head width (measured, ×1.25), nudged up 14 card px to hide the
  real hairline.
- Idle blink uses an 84px mask at 50%/30% (the face), so the reveal lands on the face rather than
  a corner.

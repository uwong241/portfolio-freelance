/**
 * Build-time configuration.
 *
 * The Web3Forms access key is a PUBLIC client-side key: it is sent in the
 * browser request and is visible in the network tab regardless of how it is
 * stored, so it is not a secret. We still prefer `VITE_WEB3FORMS_KEY` from the
 * build environment (Cloudflare Pages → Variables and secrets), and fall back
 * to the committed key so the form works even when the env var is missing
 * from the build.
 *
 * If you ever want to rotate it: generate a new key at web3forms.com, then set
 * `VITE_WEB3FORMS_KEY` in the build environment — it overrides the fallback.
 */
export const WEB3FORMS_KEY: string =
  import.meta.env.VITE_WEB3FORMS_KEY || '592aa0df-5454-4d72-9857-f19e48ea47c0';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-2': 'var(--surface-2)',
        line: 'var(--line)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        accent: 'var(--accent)',
        'accent-ink': 'var(--accent-ink)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'spider-idle': {
          '0%, 38%, 100%': { opacity: '0' },
          '8%, 22%': { opacity: '0.92' },
        },
        'spider-mobile': {
          '0%, 45%, 100%': { opacity: '0' },
          '50%': { opacity: '0.25' },
          '55%, 88%': { opacity: '0.9' },
        },
        drift: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-40px, -30px, 0)' },
        },
      },
      animation: {
        blink: 'blink 1.1s step-end infinite',
        floaty: 'floaty 6s ease-in-out infinite',
        'spider-idle': 'spider-idle 7s ease-in-out infinite',
        'spider-mobile': 'spider-mobile 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

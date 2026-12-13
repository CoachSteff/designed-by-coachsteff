// Designed by CoachSteff — Tailwind v3 preset.
// Only for projects still on Tailwind v3. On v4, use tokens/theme.css instead.
// Values point at the CSS variables, so variables.css must be loaded too.
//
//   // tailwind.config.js
//   module.exports = {
//     presets: [require('@coachsteff/designed-by-coachsteff/tokens/tailwind.preset.js')],
//     content: ['./src/**/*.{js,jsx,ts,tsx}', './node_modules/@coachsteff/designed-by-coachsteff/components/react/**/*.tsx'],
//   }

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        canvas: { DEFAULT: 'var(--color-paper)', alt: 'var(--color-paper-alt)' },
        card: 'var(--color-surface)',
        raised: 'var(--surface-raised)',
        line: { DEFAULT: 'var(--color-border)', strong: 'var(--color-border-strong)' },
        fg: { DEFAULT: 'var(--color-ink)', soft: 'var(--color-ink-soft)', faint: 'var(--color-ink-faint)' },
        brand: {
          DEFAULT: 'var(--color-signature)',
          strong: 'var(--color-signature-strong)',
          soft: 'var(--color-signature-soft)',
        },
        'on-brand': 'var(--color-on-signature)',
        crimson: 'var(--color-crimson)',
        purple: 'var(--color-purple)',
        lime: 'var(--color-lime)',
        orange: 'var(--color-orange)',
        leaf: 'var(--color-leaf)',
        sunflower: 'var(--color-sunflower)',
        live: 'var(--state-live)',
        queued: 'var(--state-queued)',
        active: 'var(--state-active)',
        failed: 'var(--state-failed)',
        agent: 'var(--state-agent)',
        idea: 'var(--state-idea)',
        'on-queued': 'var(--color-on-sunflower)',
        ok: 'var(--color-success)',
        bad: 'var(--color-error)',
      },
      fontFamily: {
        sans: ['"Inter Variable"', 'var(--font-body)'],
        serif: ['"Fraunces Variable"', 'var(--font-display)'],
      },
      borderRadius: { sm: 'var(--radius-sm)', md: 'var(--radius-md)', lg: 'var(--radius-lg)' },
      boxShadow: {
        sm: 'var(--shadow-sm)',
        md: 'var(--shadow-md)',
        lg: 'var(--shadow-lg)',
        menu: 'var(--shadow-menu)',
      },
      transitionTimingFunction: { brand: 'var(--ease)' },
      transitionDuration: { DEFAULT: '180ms' },
      maxWidth: { page: 'var(--container-max)', measure: 'var(--measure)' },
    },
  },
};

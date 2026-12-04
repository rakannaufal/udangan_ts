/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: 'rgb(var(--color-cream-rgb) / <alpha-value>)',
          soft: 'rgb(var(--color-cream-soft-rgb) / <alpha-value>)',
          elevated: 'rgb(var(--color-cream-elevated-rgb) / <alpha-value>)',
        },
        sage: {
          DEFAULT: 'rgb(var(--color-sage-rgb) / <alpha-value>)',
          dark: 'rgb(var(--color-sage-dark-rgb) / <alpha-value>)',
          light: 'rgb(var(--color-sage-light-rgb) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--color-gold-rgb) / <alpha-value>)',
          dark: 'rgb(var(--color-gold-dark-rgb) / <alpha-value>)',
          light: 'rgb(var(--color-gold-light-rgb) / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'rgb(var(--color-ink-rgb) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', '"Cormorant Garamond"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        arabic: ['"Amiri"', '"Scheherazade New"', 'serif'],
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(43, 43, 43, 0.08), 0 2px 8px -2px rgba(184, 150, 78, 0.12)',
        frame: '0 24px 60px -16px rgba(16, 28, 21, 0.45)',
      },
    },
  },
  plugins: [],
}

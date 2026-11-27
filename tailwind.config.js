/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'rgb(var(--color-primary) / <alpha-value>)',
          'primary-dark': 'rgb(var(--color-primary-dark) / <alpha-value>)',
          'primary-light': 'rgb(var(--color-primary-light) / <alpha-value>)',
          'primary-solid': 'rgb(var(--color-primary-solid) / <alpha-value>)',
          secondary: 'rgb(var(--color-secondary) / <alpha-value>)',
          'secondary-light': 'rgb(var(--color-secondary-light) / <alpha-value>)',
          bg: 'rgb(var(--color-bg) / <alpha-value>)',
          'bg-card': 'rgb(var(--color-surface) / <alpha-value>)',
          'bg-muted': 'rgb(var(--color-surface-secondary) / <alpha-value>)',
          surface: 'rgb(var(--color-surface) / <alpha-value>)',
          'surface-secondary': 'rgb(var(--color-surface-secondary) / <alpha-value>)',
          accent: 'rgb(var(--color-accent) / <alpha-value>)',
          'accent-hover': 'rgb(var(--color-accent-hover) / <alpha-value>)',
          text: 'rgb(var(--color-text) / <alpha-value>)',
          'text-muted': 'rgb(var(--color-text-muted) / <alpha-value>)',
          'text-light': 'rgb(var(--color-text-light) / <alpha-value>)',
          border: 'rgb(var(--color-border) / <alpha-value>)',
          banner: 'rgb(var(--color-banner) / <alpha-value>)',
          'banner-dark': 'rgb(var(--color-banner-dark) / <alpha-value>)',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': 'var(--shadow-soft)',
        'card': 'var(--shadow-card)',
        'hover': 'var(--shadow-hover)',
      }
    },
  },
  plugins: [],
}

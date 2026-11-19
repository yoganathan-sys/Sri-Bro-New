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
          primary: '#245C36',
          'primary-dark': '#1a4327',
          'primary-light': '#2f7445',
          secondary: '#75A85B',
          'secondary-light': '#8ebd74',
          bg: '#FAFAF5',
          'bg-card': '#FFFFFF',
          'bg-muted': '#F3F4ED',
          accent: '#E9C65B',
          'accent-hover': '#dfb944',
          text: '#252B25',
          'text-muted': '#555E55',
          'text-light': '#7E8A7E',
          border: '#E1E5DA',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(36, 92, 54, 0.06), 0 2px 6px -1px rgba(36, 92, 54, 0.04)',
        'card': '0 10px 30px -4px rgba(37, 43, 37, 0.08)',
        'hover': '0 20px 40px -6px rgba(36, 92, 54, 0.15)',
      }
    },
  },
  plugins: [],
}

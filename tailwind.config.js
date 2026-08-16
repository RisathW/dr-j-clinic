/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'clinic-gold': '#d4af37',
        'clinic-gold-light': '#f3e5ab',
        'clinic-black': '#111111',
        'clinic-gray': '#1a1a1a',
      }
    },
  },
  plugins: [],
}
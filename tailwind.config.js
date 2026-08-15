/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0A0A14',
        accent: '#D4A843',
        background: '#F0EFF4',
        graphite: '#18181B'
      },
      fontFamily: {
        sora: ['Sora', 'sans-serif'],
        instrument: ['Instrument Serif', 'serif'],
        fira: ['Fira Code', 'monospace']
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        primary: 'var(--primary)',
        accent: 'var(--accent)',
        txt: 'var(--txt)',
        'txt-dim': 'var(--txt-dim)',
        border: 'var(--border)',
      },
      fontFamily: { arabic: ['Tajawal','Cairo','sans-serif'] },
    },
  },
  plugins: [],
}

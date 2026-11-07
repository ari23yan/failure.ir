/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Samim', 'SG Kara', 'Vazirmatn', 'Noto Sans Arabic', 'Tahoma', 'sans-serif'],
        kara: ['SG Kara', 'Samim', 'Vazirmatn', 'Noto Sans Arabic', 'Tahoma', 'serif'],
        mono: ['ui-monospace', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}

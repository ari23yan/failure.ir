/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          50: '#faf9f6',
          100: '#f5f3ee',
          200: '#ebe8e0',
          300: '#ddd9cc',
          400: '#c4beac',
        },
        ink: {
          50: '#f7f7f5',
          100: '#e8e8e4',
          200: '#d1d1c9',
          300: '#a8a89c',
          400: '#78786c',
          500: '#5c5c52',
          600: '#4a4a42',
          700: '#3d3d37',
          800: '#2a2a26',
          900: '#1a1a17',
        },
        faded: {
          red: '#c4736b',
          blue: '#6b8fa3',
          yellow: '#c4a86b',
          green: '#7a9a7a',
        },
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Tahoma', 'sans-serif'],
        mono: ['Vazirmatn Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};

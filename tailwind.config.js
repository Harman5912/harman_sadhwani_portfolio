/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: '#070604',
          deep: '#050403',
          surface: '#110E0A',
          elevated: '#18140E',
        },
        gold: {
          DEFAULT: '#F5B942',
          bright: '#FDE68A',
          champagne: '#FEF3C7',
          ivory: '#FEF9E7',
          amber: '#D97706',
          brass: '#B89B5E',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};

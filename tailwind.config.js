/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#070709',
        carbon: '#0D0D11',
        graphite: '#141419',
        hairline: '#1F1F26',
        chrome: {
          bright: '#FFFFFF',
          silver: '#E4E4E7',
          muted: '#71717A',
          steel: '#27272E',
        },
        crimson: {
          DEFAULT: '#DC2626',
          bright: '#EF4444',
          deep: '#991B1B',
          dark: '#450A0A',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};

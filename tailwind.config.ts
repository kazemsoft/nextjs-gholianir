import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#10131c',
        suit: { DEFAULT: '#2340b8', dark: '#182c80' },
        tint: '#dfe6ff',
        periwinkle: '#8ea2ea',
        peach: { DEFAULT: '#ffc49b', light: '#ffd9bf' },
        copper: { DEFAULT: '#f29b63', dark: '#d97d42' },
      },
      fontFamily: {
        sans: ['var(--font-text)', 'var(--font-persian)', 'Segoe UI', 'Tahoma', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-persian)', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;

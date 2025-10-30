/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F6F1FA',
          100: '#EDE4F7',
          200: '#D9C9F0',
          300: '#C1A8E7',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
          950: '#2E1065',
        },
        rosebg: '#FCE7F3', // soft pink background used in usdt.africa marketing
      },
    },
  },
  plugins: [],
};

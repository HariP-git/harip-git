/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        mainBg: '#F7F6FC',
        cardBg: '#FFFFFF',
        primaryPurple: '#4C1D95',
        royalPurple: '#7653D6',
        lightPurple: '#A68BEF',
        lavender: '#E6E0F7',
        primaryText: '#25213D',
        secondaryText: '#77738A',
        borderLavender: '#E6E0F7',
        hoverLavender: '#F0EBFF',
      },
      boxShadow: {
        softPurple: '0 10px 30px -8px rgba(118, 83, 214, 0.14)',
        cardPurple: '0 8px 24px -6px rgba(76, 29, 149, 0.08)',
        cardHover: '0 16px 36px -8px rgba(118, 83, 214, 0.2)',
      },
    },
  },
  plugins: [],
};

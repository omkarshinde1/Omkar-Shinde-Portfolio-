/** @type {import('tailwindcss').Config} */
export default {
  // 1. Dark Mode chi garaj nasel tar hi line purn kadhun taka
  // darkMode: 'class', <-- HI LINE DELETE KARA

  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'spin-slow': 'spin 12s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      colors: {
        'dennis-white': '#f1f1f1',
        'dennis-black': '#030303', 
        'accent-cyan': '#22d3ee',
        'accent-purple': '#a855f7',
        'glass-white': 'rgba(255, 255, 255, 0.05)',
      },
      zIndex: {
        'base': '0',
        'card': '10',
        'nav': '50',
        'cursor': '999',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
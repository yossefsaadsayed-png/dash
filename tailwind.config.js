/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#0f172a',     // deep slate-900 for sidebar
          darker: '#030712',   // gray-950 for deep contrasts
          accent: '#4f46e5',   // indigo-600 for primary buttons/actives
          accentHover: '#4338ca', // indigo-700
          border: '#e2e8f0',   // slate-200 for borders
          bgLight: '#f8fafc',  // slate-50 for main background
        }
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}

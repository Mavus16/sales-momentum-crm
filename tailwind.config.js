/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vault: '#121212',
        surface: '#1E1E1E',
        surfaceHover: '#2A2A2A',
        electric: '#6366f1',
        emerald: {
          500: '#10b981',
        },
        amber: {
          500: '#f59e0b',
        }
      },
      animation: {
        'amber-pulse': 'amber-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        'amber-pulse': {
          '0%, 100%': { borderColor: 'rgba(245, 158, 11, 0.1)' },
          '50%': { borderColor: 'rgba(245, 158, 11, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}

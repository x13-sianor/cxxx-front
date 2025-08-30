/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'dark-gradient': 'radial-gradient(1200px_800px_at_20%_-10%,rgba(76,0,255,0.35),transparent),radial-gradient(1000px_600px_at_80%_0%,rgba(0,250,255,0.25),transparent),#05060a',
      },
      colors: {
        'dark-bg': '#05060a',
        'dark-surface': '#0a0b0f',
        'dark-border': 'rgba(255, 255, 255, 0.1)',
        'dark-text-primary': '#ffffff',
        'dark-text-secondary': 'rgba(255, 255, 255, 0.7)',
        'dark-text-muted': 'rgba(255, 255, 255, 0.5)',
        'dark-glass': 'rgba(255, 255, 255, 0.05)',
        'dark-glass-hover': 'rgba(255, 255, 255, 0.1)',
      },
      opacity: {
        '5': '0.05',
        '10': '0.1',
        '15': '0.15',
        '20': '0.2',
        '25': '0.25',
        '30': '0.3',
        '35': '0.35',
        '40': '0.4',
        '45': '0.45',
        '55': '0.55',
        '60': '0.6',
        '65': '0.65',
        '70': '0.7',
        '75': '0.75',
        '80': '0.8',
        '85': '0.85',
        '90': '0.9',
        '95': '0.95',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': {
            boxShadow: '0 0 20px rgba(140, 120, 255, 0.3)'
          },
          '50%': {
            boxShadow: '0 0 30px rgba(140, 120, 255, 0.6)'
          }
        }
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#fff7ed',
          100: '#ffedd5',
          400: '#fb923c',
          500: '#FF6B00',
          600: '#ea580c',
          700: '#c2410c',
        },
        ghee: {
          300: '#fde047',
          400: '#FFB300',
          500: '#F59E0B',
          600: '#d97706',
        },
        spicy: {
          400: '#f87171',
          500: '#DC2626',
          600: '#b91c1c',
        },
        dal: {
          400: '#fbbf24',
          500: '#D4A017',
          600: '#b45309',
        },
        dark: {
          900: '#0A0A0F',
          800: '#12121A',
          700: '#1A1A2E',
          600: '#16213E',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        rajdhani: ['"Rajdhani"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'spin-slow': 'spin 20s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          from: { textShadow: '0 0 20px #FF6B00, 0 0 30px #FF6B00' },
          to: { textShadow: '0 0 30px #FFB300, 0 0 50px #FFB300, 0 0 80px #FFB300' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

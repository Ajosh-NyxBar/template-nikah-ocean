/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          deep: '#0F4C75',
          blue: '#3282B8',
          aqua: '#BBE1FA',
          foam: '#EAF9FF',
          peach: '#FFD6A5',
          pink: '#FEC5BB',
          gold: '#D4AF37',
          'gold-light': '#E8C96E',
          warm: '#FFFCF7',
          dark: '#2C2C2C',
        },
      },
      fontFamily: {
        display: ['Cormorant Garamond', 'Playfair Display', 'serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        wave: {
          '0%, 100%': { transform: 'translateX(0) scaleY(1)' },
          '50%': { transform: 'translateX(-2%) scaleY(0.96)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'bubble-rise': {
          '0%': { transform: 'translateY(100vh) scale(0)', opacity: '0.6' },
          '100%': { transform: 'translateY(-100px) scale(1)', opacity: '0' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.8' },
        },
        'star-twinkle': {
          '0%, 100%': { opacity: '0.2', transform: 'scale(0.8)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
      },
      animation: {
        wave: 'wave 6s ease-in-out infinite',
        shimmer: 'shimmer 4s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'bubble-rise': 'bubble-rise 8s linear infinite',
        'fade-up': 'fade-up 1s ease-out',
        glow: 'glow 3s ease-in-out infinite',
        'star-twinkle': 'star-twinkle 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

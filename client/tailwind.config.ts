import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f0f5f3',
          100: '#d9e7df',
          200: '#b3cfbf',
          300: '#8db79f',
          400: '#679f7f',
          500: '#4a7c5e',
          600: '#3d6650',
          700: '#2d4a3e',
          800: '#234336',
          900: '#1a332a',
        },
        cream: {
          50: '#ffffff',
          100: '#fdfcfa',
          200: '#faf9f6',
          300: '#f5f4f0',
          400: '#f0ede7',
          500: '#e8e4db',
          600: '#d4cfc4',
          700: '#b8b3a8',
          800: '#9c978d',
          900: '#807c73',
        },
        sage: {
          50: '#f6f8f7',
          100: '#e8ede9',
          200: '#d1dbd3',
          300: '#b0c2b5',
          400: '#8fa997',
          500: '#6e8f79',
          600: '#5a7563',
          700: '#475d4d',
          800: '#354638',
          900: '#232f24',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'serif'],
        arabic: ['var(--font-cairo)', 'Cairo', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'bounce-slow': 'bounce 2s infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;

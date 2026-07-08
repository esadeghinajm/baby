import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './packages/frontend/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        nude: {
          50: '#fdf8f0',
          100: '#f9efe0',
          200: '#f2ddc0',
          300: '#e8c79a',
          400: '#dcaa70',
          500: '#d2914e',
          600: '#c47b3a',
          700: '#a36431',
          800: '#83502e',
          900: '#6b4329',
        },
        cream: {
          50: '#fefcf5',
          100: '#fdf7e6',
          200: '#f9edc3',
          300: '#f3dd95',
          400: '#ecc85f',
          500: '#e5b235',
          600: '#d69a23',
          700: '#b27a1d',
          800: '#8e611f',
          900: '#75501e',
        },
        sand: {
          50: '#f9f6f1',
          100: '#f0eadd',
          200: '#e0d4ba',
          300: '#cdb990',
          400: '#ba9f6b',
          500: '#ad8b53',
          600: '#9a7748',
          700: '#805f3e',
          800: '#6a4d38',
          900: '#594130',
        },
        sage: {
          50: '#f4f7f3',
          100: '#e3ebe0',
          200: '#c7d7c1',
          300: '#a1bc99',
          400: '#7a9d71',
          500: '#5b8053',
          600: '#476640',
          700: '#395134',
          800: '#30422c',
          900: '#283725',
        },
        muted: {
          50: '#f8f9fa',
          100: '#f1f3f5',
          200: '#e9ecef',
          300: '#dee2e6',
          400: '#ced4da',
          500: '#adb5bd',
          600: '#868e96',
          700: '#495057',
          800: '#343a40',
          900: '#212529',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        vazir: ['var(--font-vazir)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'fade-in': 'fadeIn 0.2s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    // the earlier WebGL homepage, no longer used
    '!./components/home/{Background.tsx,CodeWorld.jsx,DecodeText.tsx,Estimator.tsx,Extras.tsx,HomeNav.tsx,PipelineConsole.tsx,Scene3D.jsx,ScrollDirector.tsx,store.js,Work.tsx,World.jsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'Rupee', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Rupee', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'monospace'],
      },
      colors: {
        petrol: '#075f68',
        deep: '#052a33',
        lead: '#6ff0d8',
        gold: '#6ff0d8',
        mist: '#eefafb',
        ink: '#050b0d',
        panel: '#08161a',
        snow: '#e9f5f3',
        fog: '#9db4b1',
        mint: '#5eead4',
        coral: '#f2545b',
        amber: '#ffb547',
        primary: {
          50: '#eefafb',
          100: '#d9f3f5',
          200: '#b5e4e8',
          300: '#7fcdd3',
          400: '#2fa5ad',
          500: '#0b8a92',
          600: '#0a7a84',
          700: '#086a73',
          800: '#075f68',
          900: '#052a33',
        },
        tech: { 50: '#eefafb', 100: '#d9f3f5', 200: '#b5e4e8', 300: '#7fcdd3', 400: '#2fa5ad', 500: '#0b8a92', 600: '#0a7a84', 700: '#086a73', 800: '#075f68' },
        surface: { 50: '#ffffff', 100: '#f7fdfd', 200: '#eefafb', 300: '#d9f3f5' },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-teal': 'linear-gradient(135deg, #14b8a6 0%, #0d9488 50%, #0ea5e9 100%)',
        'gradient-teal-soft': 'linear-gradient(135deg, #f0fdfa 0%, #ccfbf1 50%, #e0f2fe 100%)',
        'gradient-hero': 'linear-gradient(135deg, #ffffff 0%, #f0fdfa 25%, #ccfbf1 50%, #e0f2fe 75%, #f0f9ff 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-down': 'slideDown 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.6s ease-out forwards',
        'float': 'float 4s ease-in-out infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
        'spin-slow': 'spinSlow 20s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-24px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.92)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
      },
      boxShadow: {
        'teal-sm': '0 2px 8px -1px rgba(7, 95, 104, 0.12)',
        'teal-md': '0 4px 16px -2px rgba(7, 95, 104, 0.15)',
        'teal-lg': '0 8px 32px -4px rgba(7, 95, 104, 0.2)',
        'teal-xl': '0 16px 48px -8px rgba(7, 95, 104, 0.25)',
        'glass': '0 8px 32px 0 rgba(7, 95, 104, 0.08)',
      },
    },
  },
  plugins: [],
}
export default config

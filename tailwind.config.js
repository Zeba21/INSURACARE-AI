/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F8FAFC',
        surface: '#FFFFFF',
        'surface-subtle': '#F1F5F9',
        'navy-dark': '#0B192C',
        'navy-surface': '#0F2038',
        'navy-card': '#152A47',
        'brand-navy': {
          700: '#152A47',
          800: '#0F2038',
          900: '#0B192C',
          950: '#060E18',
        },
        'brand-teal': {
          50: '#F0FDFA',
          100: '#CCFBF1',
          200: '#99F6E4',
          300: '#5EEAD4',
          400: '#2DD4BF',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          800: '#115E59',
          900: '#134E4A',
        },
        'text-primary': '#0F172A',
        'text-secondary': '#475569',
        'text-muted': '#94A3B8',
        'border-subtle': '#E2E8F0',
        'border-strong': '#CBD5E1',
        'teal-primary': '#0D9488',
        'teal-dark': '#0F766E',
        'teal-light': '#F0FDFA',
        'teal-border': '#99F6E4',
        'amber-accent': '#F59E0B',
        'amber-dark': '#D97706',
        'amber-light': '#FFFBEB',
        tint: {
          health: '#0D9488',
          'health-light': '#F0FDFA',
          motor: '#2563EB',
          'motor-light': '#EFF6FF',
          life: '#7C3AED',
          'life-light': '#F5F3FF',
          travel: '#059669',
          'travel-light': '#ECFDF5',
        }
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        sans: ['"Public Sans"', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px -1px rgba(0, 0, 0, 0.05)',
        'card-hover': '0 8px 25px -4px rgba(11, 25, 44, 0.08), 0 4px 10px -3px rgba(11, 25, 44, 0.04)',
        'glow-teal': '0 0 25px -3px rgba(13, 148, 136, 0.35)',
        'glow-amber': '0 0 30px -2px rgba(245, 158, 11, 0.45)',
      },
      keyframes: {
        soundwave: {
          '0%, 100%': { height: '8px' },
          '50%': { height: '24px' },
        },
        ripple: {
          '0%': { transform: 'scale(0.95)', opacity: '0.8' },
          '100%': { transform: 'scale(1.5)', opacity: '0' },
        },
      },
      animation: {
        'soundwave': 'soundwave 1.2s ease-in-out infinite',
        'ripple': 'ripple 2s cubic-bezier(0, 0.2, 0.8, 1) infinite',
      }
    },
  },
  plugins: [],
}

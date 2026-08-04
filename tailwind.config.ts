import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1320px' },
    },
    extend: {
      colors: {
        void: {
          DEFAULT: '#05080f',
          50: '#0f1626',
          100: '#0b1220',
          200: '#080d19',
          300: '#05080f',
        },
        indigo: {
          350: '#818cf8',
        },
        ink: {
          DEFAULT: '#e5e7eb',
          muted: '#96a0b5',
          faint: '#64708a',
        },
        catalyst: {
          primary: '#6366f1',
          accent: '#60a5fa',
          secondary: '#818cf8',
          violet: '#a855f7',
          cyan: '#22d3ee',
          amber: '#fbbf24',
          emerald: '#34d399',
          rose: '#fb7185',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem' }],
      },
      letterSpacing: {
        tightest: '-0.045em',
      },
      backgroundImage: {
        'grid-fade':
          'linear-gradient(to bottom, rgba(5,8,15,0) 0%, rgba(5,8,15,0.9) 100%)',
        'catalyst-gradient':
          'linear-gradient(135deg, #6366f1 0%, #818cf8 45%, #60a5fa 100%)',
      },
      boxShadow: {
        glass: '0 1px 0 0 rgba(255,255,255,0.06) inset, 0 24px 64px -32px rgba(2,6,23,0.9)',
        lift: '0 32px 80px -40px rgba(99,102,241,0.55)',
        halo: '0 0 0 1px rgba(129,140,248,0.22), 0 24px 70px -30px rgba(99,102,241,0.5)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        marquee: {
          from: { transform: 'translate3d(0,0,0)' },
          to: { transform: 'translate3d(-50%,0,0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-14px,0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.24s cubic-bezier(0.32,0.72,0,1)',
        'accordion-up': 'accordion-up 0.24s cubic-bezier(0.32,0.72,0,1)',
        marquee: 'marquee 42s linear infinite',
        drift: 'drift 7s ease-in-out infinite',
        shimmer: 'shimmer 2.4s ease-in-out infinite',
        'pulse-ring': 'pulseRing 2.8s cubic-bezier(0.22,1,0.36,1) infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config

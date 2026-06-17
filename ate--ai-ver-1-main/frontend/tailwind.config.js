/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Vibrant Turquoise & Cream palette ────────────
        brand: {
          bg:      '#0D94A4',   // global app background (vibrant teal)
          sidebar: '#0A7B8C',   // sidebar (deeper teal)
          card:    '#1BA4B6',   // card / surface (lighter teal)
          yellow:  '#FDE047',   // primary accent (soft yellow/cream)
        },
        teal: {
          950: '#063040',
          900: '#0A4F5C',
          800: '#0A7B8C',
          700: '#0D94A4',
          600: '#1BA4B6',
          500: '#2BBFD4',
          400: '#3DD6EA',
          300: '#6DE4F0',
        },
        // Refined accent palette
        neon: {
          primary: '#FDE047',
          cyan:    '#22D3EE',
          blue:    '#3b82f6',
          violet:  '#8b5cf6',
          pink:    '#ec4899',
          green:   '#10b981',
          amber:   '#f59e0b',
          red:     '#ef4444',
        },
        surface: {
          0: '#0D94A4',
          1: '#0A7B8C',
          2: '#1BA4B6',
          3: 'rgba(255,255,255,0.15)',
        },
        glass: {
          DEFAULT: 'rgba(255,255,255,0.15)',
          border:  'rgba(255,255,255,0.3)',
          hover:   'rgba(255,255,255,0.22)',
        },
      },
      backgroundImage: {
        'grid-subtle':   'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        'glow-yellow':   'radial-gradient(ellipse at center, rgba(253,224,71,0.15) 0%, transparent 70%)',
        'glow-teal':     'radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, transparent 70%)',
      },
      backgroundSize: {
        'grid': '48px 48px',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon-yellow':  '0 0 20px rgba(253,224,71,0.35), 0 0 50px rgba(253,224,71,0.10)',
        'card-teal':    '0 8px 30px rgba(10,123,140,0.3)',
        'card-yellow':  '0 8px 30px rgba(253,224,71,0.25)',
        'glass':        '0 8px 32px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.2)',
        'card':         '0 4px 24px rgba(0,0,0,0.12)',
        'card-hover':   '0 12px 40px rgba(0,0,0,0.18), 0 0 20px rgba(253,224,71,0.08)',
      },
      animation: {
        'fade-in':    'fadeIn 0.5s ease forwards',
        'bounce-in':  'bounceIn 0.6s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow':       'glow 2s ease-in-out infinite alternate',
        'shimmer':    'shimmer 2s linear infinite',
        'float':      'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceIn: {
          '0%':   { opacity: '0', transform: 'scale(0.85)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glow: {
          '0%':   { opacity: '0.6' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
}

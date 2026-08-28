/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // --- Homepage "Electric Azure" palette (scoped to / via .cw-home) ---
        // Blue-tinted neutral ramp used in place of slate on the homepage.
        night: {
          50: '#f2f6ff',
          100: '#e2ebff',
          200: '#d3e0fb',
          300: '#b0c4e8',
          400: '#8ba3cc',
          500: '#5f7aa8',
          600: '#3d5480',
          700: '#243a63',
          800: '#14224a',
          850: '#0e1838',
          900: '#0a1230',
          950: '#050a1a',
        },
        // Electric blue accent
        neon: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#7dabff',
          400: '#4f8cff',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
          800: '#1e3a8a',
          900: '#172554',
          950: '#0b1229',
        },
        // Soft light-blue secondary accent
        mint: {
          50: '#f0f7ff',
          100: '#e0efff',
          200: '#c7e0ff',
          300: '#9ec5fe',
          400: '#6ea8fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e3a8a',
          900: '#172554',
          950: '#0a1024',
        },
        brand: {
          // Company Brand Colors
          // blue: '#2563EB',
          blue: '#2563eb',
          // 'blue-light': '#60A5FA',
          'blue-light': '#93C5FD',
          'blue-light1': '#eff6ff',
          'blue-dark': '#1a4f8c',
          yellow: '#FBBF24',
          'yellow-light': '#FCD34D',
          'yellow-light1': '#fefce8',
          'yellow-dark': '#F59E0B',
          'yellow-light-bg': "#fcb60124",
          red: '#EF4444',
          'red-light': '#F87171',
          'red-dark': '#DC2626',
          green: '#32CD32',
          'green-light': '#34D399',
          'green-light1': '#f0fdf4',
          'green-dark': '#059669',
          purple: '#8B5CF6',
          'purple-light': '#A78BFA',
          'purple-dark': '#7C3AED',
          // Neutral Colors
          white: '#FFFFFF',
          grey: '#CED4DA',
          'light-grey': '#F8F9FA',
          'medium-grey': '#6C757D',
          'dark-grey': '#212529',
          black: '#000000',
        }
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 2px 10px -2px rgba(0, 0, 0, 0.05)',
        'compact': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        poppins: ['Poppins', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'hero-xl': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1', fontWeight: '700' }],
        'hero-lg': ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2', fontWeight: '700' }],
        'hero-md': ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.2', fontWeight: '700' }],
        'hero-sm': ['clamp(1.5rem, 2.5vw, 2rem)', { lineHeight: '1.3', fontWeight: '700' }],
        'subtitle': ['clamp(1.125rem, 2vw, 1.5rem)', { lineHeight: '1.4', fontWeight: '400' }],
        'subtitle-sm': ['clamp(1rem, 1.5vw, 1.25rem)', { lineHeight: '1.5', fontWeight: '400' }],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out',
        'fade-in-delay': 'fadeIn 1s ease-out 0.3s both',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'slide-in': 'slideIn 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'fade-in-scale': 'fadeInScale 0.5s ease-out',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'bounce-subtle': 'bounceSubtle 2s ease-in-out infinite',
        // --- Homepage "Electric Azure" motion set ---
        'pulse-slower': 'pulseSlower 9s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        'spin-slow-reverse': 'spin 24s linear infinite reverse',
        'blob-a': 'blobA 26s ease-in-out infinite',
        'blob-b': 'blobB 32s ease-in-out infinite',
        'blob-c': 'blobC 38s ease-in-out infinite',
        'border-flow': 'borderFlow 6s linear infinite',
        'sheen': 'sheen 3.2s ease-in-out infinite',
        'float-soft': 'floatSoft 5s ease-in-out infinite',
        'scan-line': 'scanLine 7s linear infinite',
      },
      fontWeight: {
        bold: '500',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(50px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        fadeInScale: {
          '0%': { opacity: '0', transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
        // --- Homepage "Electric Azure" keyframes ---
        pulseSlower: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(1)' },
          '50%': { opacity: '0.7', transform: 'scale(1.08)' },
        },
        blobA: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1)' },
          '33%': { transform: 'translate3d(6%, -8%, 0) scale(1.12)' },
          '66%': { transform: 'translate3d(-5%, 6%, 0) scale(0.94)' },
        },
        blobB: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(1.05)' },
          '40%': { transform: 'translate3d(-8%, 5%, 0) scale(0.92)' },
          '75%': { transform: 'translate3d(7%, 7%, 0) scale(1.15)' },
        },
        blobC: {
          '0%, 100%': { transform: 'translate3d(0,0,0) scale(0.95)' },
          '50%': { transform: 'translate3d(4%, -10%, 0) scale(1.2)' },
        },
        borderFlow: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '60%, 100%': { transform: 'translateX(220%)' },
        },
        floatSoft: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
    },
  },
  plugins: [],
}
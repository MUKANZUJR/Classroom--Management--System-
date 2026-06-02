/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        'primary-dark': '#1e3a8a',
        'primary-light': '#3b82f6',
        secondary: '#60a5fa',
        'secondary-dark': '#3b82f6',
        accent: '#0ea5e9',
        'accent-dark': '#0284c7',
        success: '#10b981',
        danger: '#ef4444',
        warning: '#f59e0b',
        info: '#0ea5e9',
        white: '#ffffff',
        gradient: {
          start: '#1e40af',
          mid: '#3b82f6',
          end: '#60a5fa',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
        'gradient-accent': 'linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)',
        'gradient-warm': 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
        'gradient-cool': 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
      },
      boxShadow: {
        'glow-sm': '0 0 12px rgba(30, 64, 175, 0.25)',
        'glow': '0 0 20px rgba(30, 64, 175, 0.35)',
        'glow-lg': '0 0 30px rgba(30, 64, 175, 0.4)',
        'glow-accent': '0 0 25px rgba(14, 165, 233, 0.35)',
        'glass': '0 8px 32px rgba(31, 38, 135, 0.08)',
      },
      backdropBlur: {
        'glass': 'blur(10px)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'bounce-gentle': 'bounce-gentle 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 8px rgba(99, 102, 241, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.6)' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'slide-up': {
          from: { transform: 'translateY(20px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-gentle': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}

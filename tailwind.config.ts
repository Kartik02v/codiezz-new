import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-space': '#0A0A0B',
        'void-black': '#050506',
        'carbon-black': '#111113',
        'midnight-black': '#0F0F10',
        'electric-cyan': '#00D4FF',
        'cyber-purple': '#7B2FFF',
        'neon-pink': '#FF006E',
        'plasma-blue': '#0066FF',
        'matrix-green': '#00FF88',
        'pure-white': '#FFFFFF',
        'soft-white': '#FAFAFA',
        'pearl-white': '#F5F5F5',
        'silver': '#B8BCC8',
        'dim-gray': '#6B7280',
        'dark-gray': '#4B5563',
      },
      fontFamily: {
        'space-grotesk': ['var(--font-space-grotesk)', 'sans-serif'],
        'inter': ['var(--font-inter)', 'sans-serif'],
      },
      animation: {
        'shimmer': 'shimmer 3s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'morph': 'morph 10s ease-in-out infinite',
        'glitch': 'glitch 0.3s ease-in-out',
        'typewriter': 'typewriter 2s steps(40) forwards',
        'blink': 'blink 1s infinite',
        'draw': 'draw 2s ease-out forwards',
        'slide-up': 'slide-up 0.5s ease-out forwards',
        'slide-down': 'slide-down 0.5s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-out forwards',
        'scale-in': 'scale-in 0.5s cubic-bezier(0.68, 0.0, 0.265, 1.0) forwards',
        'bounce-in': 'bounce-in 0.6s cubic-bezier(0.68, 0.0, 0.265, 1.0) forwards',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-100% 0' },
          '100%': { backgroundPosition: '100% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,212,255,0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(0,212,255,0.8)' },
        },
        morph: {
          '0%, 100%': { borderRadius: '60% 40% 30% 70% / 60% 30% 70% 40%' },
          '50%': { borderRadius: '30% 60% 70% 40% / 50% 60% 30% 60%' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        typewriter: {
          '0%': { width: '0' },
          '100%': { width: '100%' },
        },
        blink: {
          '0%, 50%, 100%': { opacity: '1' },
          '25%, 75%': { opacity: '0' },
        },
        draw: {
          '0%': { strokeDashoffset: '1000' },
          '100%': { strokeDashoffset: '0' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'bounce-in': {
          '0%': { transform: 'scale(0.5)', opacity: '0' },
          '50%': { transform: 'scale(1.1)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #00D4FF 0%, #7B2FFF 50%, #FF006E 100%)',
        'gradient-mesh-1': 'radial-gradient(at 20% 80%, rgba(0,212,255,0.2) 0%, transparent 50%)',
        'gradient-mesh-2': 'radial-gradient(at 80% 20%, rgba(123,47,255,0.2) 0%, transparent 50%)',
        'gradient-mesh-3': 'radial-gradient(at 50% 50%, rgba(255,0,110,0.13) 0%, transparent 70%)',
        'gradient-glow': 'radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};

export default config;
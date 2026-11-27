/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#060709',
          900: '#0b0d12',
          850: '#10131b',
          800: '#161a24',
          700: '#202636',
        },
        lime: {
          neon: '#a3ff12',
          soft: '#b8ff47',
        },
        purple: {
          neon: '#a855f7',
          deep: '#7e22ce',
        },
        cyan: {
          neon: '#22d3ee',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
        'hero-radial':
          'radial-gradient(circle at 20% 20%, rgba(163, 255, 18, 0.10), transparent 45%), radial-gradient(circle at 80% 30%, rgba(168, 85, 247, 0.12), transparent 45%), radial-gradient(circle at 50% 80%, rgba(34, 211, 238, 0.08), transparent 50%)',
      },
      boxShadow: {
        'glow-lime': '0 0 28px -6px rgba(163, 255, 18, 0.35)',
        'glow-purple': '0 0 28px -6px rgba(168, 85, 247, 0.35)',
        card: '0 10px 35px -15px rgba(0, 0, 0, 0.7)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};

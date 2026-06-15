/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/popup/**/*.{ts,tsx,html}'],
  prefix: 'if-',
  theme: {
    extend: {
      colors: {
        panel: {
          bg: '#0d1117',
          surface: '#161b22',
          border: '#30363d',
          text: '#e6edf3',
          muted: '#8b949e',
        },
        category: {
          military: '#58a6ff',
          emergency: '#f85149',
          historic: '#bc8cff',
          rare: '#d29922',
          interesting: '#3fb950',
          orbit: '#79c0ff',
          vip: '#f0883e',
        },
      },
      width: {
        sidebar: '400px',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-in': 'slide-in 0.3s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        },
        'slide-in': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};

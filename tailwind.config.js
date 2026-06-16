/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        canvas: '#0f1117',
        surface: '#1a1d27',
        'surface-2': '#22263a',
        'surface-3': '#2a2f45',
        border: '#2d3150',
        'border-2': '#3d4470',
        text: {
          primary: '#e8eaf6',
          secondary: '#9ba3c8',
          muted: '#5c6494',
        },
        accent: {
          blue: '#4f7fff',
          green: '#22c55e',
          red: '#ef4444',
          orange: '#f97316',
          yellow: '#eab308',
        },
        status: {
          healthy: '#22c55e',
          degraded: '#f97316',
          down: '#ef4444',
          success: '#22c55e',
          error: '#ef4444',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        node: '0 4px 24px rgba(0,0,0,0.5)',
        'node-selected': '0 0 0 2px #4f7fff, 0 4px 24px rgba(0,0,0,0.5)',
        panel: '0 8px 40px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'gradient-slider': 'linear-gradient(to right, #3b82f6, #22c55e, #eab308, #ef4444)',
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#05070d',
          900: '#070a12',
          850: '#0b0f1a',
          800: '#0f1422',
          700: '#161d30',
          600: '#212a45',
        },
        luminous: {
          50: '#fafbfe',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#090d16',
        },
        cyber: {
          cyan: '#00f0ff',
          'cyan-hover': '#38f5ff',
          cobalt: '#2563eb',
          'cobalt-hover': '#1d4ed8',
          violet: '#7c3aed',
          emerald: '#059669',
          amber: '#d97706',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'luminous-card': '0 10px 30px -5px rgba(15, 23, 42, 0.05), 0 0 1px 1px rgba(15, 23, 42, 0.05)',
        'luminous-glow': '0 20px 50px -10px rgba(37, 99, 235, 0.15)',
        'cyan-glow': '0 0 25px -5px rgba(0, 240, 255, 0.4)',
        'cobalt-glow': '0 0 25px -5px rgba(37, 99, 235, 0.35)',
      },
    },
  },
  plugins: [],
}

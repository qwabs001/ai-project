/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        buy: '#16a34a',
        sell: '#dc2626',
        neutral: '#4b5563',
      },
      backgroundImage: {
        'radial-glow':
          'radial-gradient(circle at top left, rgba(59,130,246,0.15), transparent 45%), radial-gradient(circle at bottom right, rgba(45,212,191,0.15), transparent 50%)',
      },
      boxShadow: {
        glow: '0 25px 50px -12px rgba(59,130,246,0.35)',
      },
    },
  },
  plugins: [],
}


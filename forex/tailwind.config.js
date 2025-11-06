/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0EF6CC',
        accent: '#1E293B',
        backgroundLight: '#F7F9FA',
        backgroundDark: '#0B0E13',
        surface: 'rgba(14, 246, 204, 0.05)',
        'surface-dark': 'rgba(14, 246, 204, 0.12)',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 25px rgba(14, 246, 204, 0.35)',
        card: '0 20px 45px rgba(15, 23, 42, 0.16)',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at 20% 20%, rgba(14, 246, 204, 0.25), transparent 55%), radial-gradient(circle at 80% 20%, rgba(14, 246, 204, 0.12), transparent 45%), radial-gradient(circle at 50% 80%, rgba(14, 167, 246, 0.1), transparent 40%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.6s linear infinite',
      },
    },
  },
  plugins: [],
}


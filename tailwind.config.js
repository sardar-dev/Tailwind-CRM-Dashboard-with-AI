/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0d1020',
          900: '#12172b',
          800: '#171d35',
          700: '#1f2744',
          600: '#2a3358',
        },
        neon: {
          pink: '#d946ef',
          purple: '#a855f7',
          cyan: '#22e5d6',
          blue: '#3b9cf5',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        'slide-in': 'slideIn 0.3s ease-out both',
      },
    },
  },
  plugins: [],
}

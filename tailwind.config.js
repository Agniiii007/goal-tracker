/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      colors: {
        coral: {
          50: '#FFF3EF',
          100: '#FFE3D9',
          200: '#FFC4AE',
          300: '#FF9F7F',
          400: '#FF8259',
          500: '#FF6B4A',
          600: '#F4502C',
          700: '#D63C1C',
          800: '#B03118',
          900: '#8A2814'
        },
        surface: {
          light: '#F4F5F7',
          dark: '#0F1115'
        },
        card: {
          light: '#FFFFFF',
          dark: '#181B22'
        }
      },
      borderRadius: {
        bubble: '28px',
        'bubble-lg': '32px'
      },
      boxShadow: {
        premium: '0 20px 45px -12px rgba(20, 20, 43, 0.12), 0 4px 12px -4px rgba(20, 20, 43, 0.06)',
        'premium-dark': '0 20px 45px -12px rgba(0, 0, 0, 0.45), 0 4px 12px -4px rgba(0, 0, 0, 0.3)',
        glow: '0 8px 24px -6px rgba(255, 107, 74, 0.45)'
      },
      backdropBlur: {
        xs: '2px'
      }
    }
  },
  plugins: []
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          black: '#141414',
          gray: '#221f1f',
          dark: '#0f0f0f',
        }
      },
      fontSize: {
        'xs': ['12px', '16px'],
        'sm': ['14px', '20px'],
        'base': ['16px', '24px'],
        'lg': ['18px', '28px'],
        'xl': ['20px', '28px'],
      },
      letterSpacing: {
        tighter: '-0.05em',
      },
      backdropBlur: {
        'xl': '20px',
      }
    },
  },
  plugins: [],
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        space: {
          900: '#050510',
          800: '#0B0D17',
          700: '#15192B',
          600: '#1F2440',
        },
        neon: {
          blue: '#4DFFFF',
          purple: '#B026FF',
          pink: '#FF2A85'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

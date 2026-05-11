/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#0b0f1a',
        text: '#ffffff',
        accent: '#e10600',
        secondary: '#d0d0d2',
        carbon: '#15151e',
      },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        sans: ['"Titillium Web"', 'sans-serif'],
        racing: ['"Racing Sans One"', 'cursive'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        }
      },
      animation: {
        marquee: 'marquee 15s linear infinite',
      }
    },
  },
  plugins: [],
}

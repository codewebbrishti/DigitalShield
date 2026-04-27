/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0A0F1E',
          light: '#1A2138',
          lighter: '#252F4A',
          dark: '#050811'
        },
        electric: {
          DEFAULT: '#00D4FF',
          hover: '#33DDFF',
          dark: '#009ACD'
        },
        gold: {
          DEFAULT: '#FFD700',
          hover: '#FFDF33',
          dark: '#CCAC00'
        },
        danger: {
          DEFAULT: '#FF3366',
          dark: '#CC0033'
        },
        success: {
          DEFAULT: '#00FF9D',
          dark: '#00CC7A'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Chakra Petch"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace']
      }
    },
  },
  plugins: [],
}

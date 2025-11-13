/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Neo-Playful Editorial Palette
        editorial: {
          yellow: '#FEE440',
          'yellow-dark': '#F5D000',
          pink: '#FFB4C2',
          'pink-dark': '#FF8FA3',
          blue: '#87CEEB',
          'blue-dark': '#4A9FD5',
          charcoal: '#2D2D2D',
          'gray-mid': '#666666',
          'gray-light': '#A0A0A0',
          cream: '#FAFAFA',
        },
      },
      fontFamily: {
        // Light, editorial-style sans-serif
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Inter', 'Helvetica Neue', 'sans-serif'],
      },
      letterSpacing: {
        'editorial': '0.025em',
        'editorial-wide': '0.05em',
      },
      lineHeight: {
        'editorial': '1.75',
        'editorial-relaxed': '1.85',
      },
    },
  },
  plugins: [],
}
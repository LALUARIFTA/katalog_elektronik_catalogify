/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#B8C9D4',
          frame: '#222222',
          yellow: '#FDE073',
          yellowActive: '#FCD34D',
          purple: '#DEC8FE',
          blue: '#C3E5FE',
          mint: '#C6F6D5',
          peach: '#FED7AA',
          coral: '#F26B4E',
          coralHover: '#E05638',
          dark: '#222222',
          cardBorder: '#222222'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['Fredoka', 'sans-serif']
      }
    }
  },
  plugins: []
};

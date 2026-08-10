/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        primary: '#0066A6',
        primaryLight: '#6CC6F2',
        primaryDark: '#003F63',
        accent: '#F2D700',
        neutralLight: '#F5F7FA',
        neutralDark: '#2A2A2A',
        skyblue: '#6CC6F2',
        brown: '#003F63',
        'brown-light': '#0066A6'
      },
      fontFamily: {
        display: ['"Inter"', 'sans-serif'],
        sans: ['"Inter"', 'sans-serif']
      }
    }
  },
  plugins: []
};

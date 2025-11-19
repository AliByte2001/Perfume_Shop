/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fffaf7',
          100: '#fff0e6',
          500: '#b56c55'
        }
      },
      screens: {
        'xs': '375px',   // small phones
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '4k': '2560px'   // custom if you want
      }
    },
  },
  plugins: [],
}

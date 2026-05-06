/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#C07848',
        'primary-dark': '#A86030',
        'primary-light': '#D4956A',
      },
    },
  },
  plugins: [],
}


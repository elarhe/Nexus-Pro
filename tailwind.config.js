/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      'xs-classic': '480px', // móvil extra pequeño / clásico
      'xs': '510px',         // móvil pequeño
      'md': '767px',         // tablet o móvil grande
      'lg': '990px',         // ordenador pantalla pequeña
      'xl': '1920px',        // ordenador FULL HD (1920x1080)
    },
    extend: {},
  },
  plugins: [],
}
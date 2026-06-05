import forms from '@tailwindcss/forms'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        oya: {
          green:   "#2E7D32",
          lime:    "#66BB6A",
          gold:    "#F9A825",
          dark:    "#1B1B1B",
          gray:    "#F5F5F5",
          muted:   "#757575",
          danger:  "#C62828",
          warning: "#EF6C00",
          info:    "#1565C0",
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [forms],
}
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        legoYellow: "#FFD500",
        legoRed: "#E3000B",
        legoBlue: "#006CB7",
        legoGreen: "#00853E",
        primary: "#FFD500", // Yellow is king at LEGO
        secondary: "#E3000B",
        background: "#FFFFFF",
        dark: "#121212",
      },
      fontFamily: {
        sans: ['Outfit', 'Poppins', 'sans-serif'],
      },
      borderRadius: {
        'lego': '12px',
      },
      boxShadow: {
        'lego': '0 4px 0 #c7a100',
        'lego-red': '0 4px 0 #a30008',
      }
    },
  },
  plugins: [],
}

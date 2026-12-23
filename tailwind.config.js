/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#163A6E",
          dark: "#102B52",
          light: "#235396",
          soft: "#EDF3FB",
        },
        emerald: {
          brand: "#217A4B",
          dark: "#185E39",
          soft: "#EAF5EF",
        },
        gold: {
          DEFAULT: "#D4A12A",
          soft: "#FCF6E3",
          dark: "#946C12",
        },
        surface: {
          warm: "#FFFFFF",
          paper: "#F6F8FC",
          card: "#FFFFFF",
          border: "#DCE4F0",
        },
        ink: {
          DEFAULT: "#16253B",
          muted: "#52647D",
          subtle: "#334155",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "-apple-system", "sans-serif"],
        serif: ["var(--font-merriweather)", "Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 1px 3px rgba(22, 58, 110, 0.06), 0 1px 2px rgba(22, 58, 110, 0.04)",
        card: "0 12px 32px -12px rgba(22, 58, 110, 0.14)",
      },
    },
  },
  plugins: [],
};

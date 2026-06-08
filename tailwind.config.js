/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        bg2: "var(--bg2)",
        card: "var(--card)",
        border: "var(--border)",
        cream: "var(--cream)",
        // pink & yellow tetap sama
        pink: {
          DEFAULT: "#FF3D8A",
          light: "#ff85b3",
        },
        yellow: "#F5C842",
        cream: "#FFF5E4",
      },
      fontFamily: {
        dela: ["'Dela Gothic One'", "sans-serif"],
        nunito: ["'Nunito'", "sans-serif"],
      },
    },
  },
  plugins: [],
};

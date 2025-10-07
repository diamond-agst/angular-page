/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts,scss}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#312442",
        bgSoft: "#2a2040",
        bgPanel: "#2d2246",
        textMain: "#e7e6ee",
        textDim: "#b9b4c9",
        accent: "#ff4d4f",
        divider: "#43365e",
      },
      boxShadow: {
        soft: "0 1px 0 rgba(255,255,255,0.04), inset 0 0 0 1px rgba(255,255,255,0.02)"
      }
    },
  },
  plugins: [],
};

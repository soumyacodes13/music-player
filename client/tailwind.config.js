/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        softLavender: "#EDE9FE",
        cozyPink: "#FCE7F3",
        warmCream: "#FFF7ED",
        mutedPurple: "#C4B5FD"
      }
    }
  },
  plugins: [],
}
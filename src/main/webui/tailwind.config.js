/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1e1b16",
        parchment: "#f7f1e7",
        clay: "#d9c7b8",
        ocean: "#1f5d6c",
        sun: "#f3a847",
      },
      boxShadow: {
        soft: "0 10px 40px rgba(30, 27, 22, 0.12)",
      },
    },
  },
  plugins: [],
};

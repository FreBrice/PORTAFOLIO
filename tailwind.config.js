/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0891b2", // Color principal: Cyan
        secondary: "#1e293b", // Color secundario: Slate oscuro
        accent: "#f97316", // Color de acento: Naranja
        light: "#f8fafc", // Color claro
        dark: "#0f172a", // Color oscuro
      },
    },
  },
  plugins: [],
}
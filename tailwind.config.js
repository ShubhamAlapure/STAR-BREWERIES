/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        espresso: {
          black: "#0B0705",
          900: "#150D0A",
          800: "#211510",
          700: "#2A1B12",
        },
        coffee: {
          700: "#4A2E1F",
        },
        caramel: {
          400: "#D9924F",
          500: "#C17A3D",
        },
        gold: {
          400: "#D9A857",
        },
        cream: {
          100: "#F3E4CF",
          200: "#E8D4B8",
        },
        muted: {
          DEFAULT: "#9C8672",
          dark: "#5A4A3D",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        sans: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

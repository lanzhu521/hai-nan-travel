/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.5rem", lg: "2rem" },
    },
    extend: {
      colors: {
        ocean: {
          50: "#eaf5fd",
          100: "#d0e9fb",
          200: "#a6d3f6",
          300: "#6fb4ef",
          400: "#3a8fe0",
          500: "#1a6fc7",
          600: "#0f56a5",
          700: "#0c4786",
          800: "#0d3a6c",
          900: "#0e3158",
          950: "#081f3a",
        },
        sand: {
          50: "#fdfbf7",
          100: "#f7f1e8",
          200: "#ece0cb",
        },
      },
      fontFamily: {
        display: ['"Manrope"', "system-ui", "sans-serif"],
        body: ['"Manrope"', '"PingFang SC"', '"Microsoft YaHei"', "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "fade-up": "fadeUp 0.7s ease-out forwards",
        "slide-down": "slideDown 0.3s ease-out forwards",
        "float-slow": "floatSlow 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

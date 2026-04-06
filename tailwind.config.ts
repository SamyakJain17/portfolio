import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#e6f1fe",
          100: "#cce3fd",
          200: "#99c7fb",
          300: "#66aaf9",
          400: "#338ef7",
          500: "#0072f5",
          600: "#005bc4",
          700: "#004493",
          800: "#0a192f",
          900: "#020c1b",
          950: "#010812",
        },
        accent: {
          DEFAULT: "#64ffda",
          50: "#e6fff8",
          100: "#ccfff1",
          200: "#99ffe3",
          300: "#64ffda",
          400: "#33ffd1",
          500: "#00e5bf",
          600: "#00b899",
          700: "#008a73",
          800: "#005c4d",
          900: "#002e26",
        },
        slate: {
          light: "#a8b2d1",
          DEFAULT: "#8892b0",
          dark: "#495670",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-down": "slideDown 0.3s ease-out",
        float: "float 6s ease-in-out infinite",
        glow: "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(100, 255, 218, 0.2)" },
          "100%": { boxShadow: "0 0 20px rgba(100, 255, 218, 0.4)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

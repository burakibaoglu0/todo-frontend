import type { Config } from "tailwindcss";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/assets/styles/**/*.{css}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        sand: "#d9d0c0",
        charcoal: "#353534",
        "charcoal-dark": "#2c2c2c",
        dust: "#777b77",
        "light-sand": "#e8dfcc",
        "coal-ink": "#3b3b3b",
        // Neon dark blue theme
        "neon-blue": "#1f51ff",
        "neon-blue-light": "#3a7bfc",
        "neon-blue-dark": "#0a1a2f",
        "neon-cyan": "#00fff7",
        "neon-purple": "#7f5af0",
        "neon-bg": "#0a1627",
        "neon-card": "#101c33",
        "neon-border": "#223366",
      },
      fontFamily: {
        playfair: "var(--font-playfair-display)",
        roboto: "var(--font-roboto-condensed)",
        alumni: "var(--font-alumni-sans)",
        bebas: "var(--font-bebas-neue)",
      },
      boxShadow: {
        neon: "0 0 16px 2px #1f51ff, 0 0 32px 4px #00fff7",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "neon-gradient":
          "linear-gradient(135deg, #0a1627 0%, #1f51ff 60%, #00fff7 100%)",
      },
      fontSize: {
        "2xs": "0.5rem",
      },
      outline: {
        off: "none",
      },
      width: {
        "1/10": "10%",
        "2/10": "20%",
        "3/10": "30%",
        "4/10": "40%",
        "5/10": "50%",
        "6/10": "60%",
        "7/10": "70%",
        "8/10": "80%",
        "9/10": "90%",
      },
      transitionProperty: {
        "max-width": "max-width",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInScale: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.8s ease-out forwards",
        fadeInUp: "fadeInUp 0.8s ease-out forwards",
        fadeInScale: "fadeInScale 1s ease-out forwards",
      },
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        xl: "5rem",
      },
    },
    screens: {
      xs: "575px",
      sm: "670px",
      md: "768px",
      lg: "1024px",
      xl: "1260px",
      "2xl": "1440px",
    },
  },
  plugins: [],
} satisfies Config;

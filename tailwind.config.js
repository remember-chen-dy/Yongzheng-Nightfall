/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        "rice-paper": "#F5F0E6",
        "cinnabar": "#8B1A1A",
        "cinnabar-dark": "#6B1212",
        "indigo-qing": "#1A2B3C",
        "gilt": "#C89F5E",
        "gilt-light": "#DDC090",
        "ink": "#2C241B",
        "ink-light": "#5A4D3B",
      },
      fontFamily: {
        display: ["'Ma Shan Zheng'", "'Kaiti SC'", "'STKaiti'", "'KaiTi'", "cursive"],
        serif: ["'Noto Serif SC'", "'Songti SC'", "'SimSun'", "'STSong'", "serif"],
      },
      backgroundImage: {
        "paper-texture": "url('/textures/rice-paper.png')",
      },
      boxShadow: {
        "scroll": "0 10px 40px -10px rgba(44, 36, 27, 0.25)",
        "card": "0 4px 20px rgba(44, 36, 27, 0.12)",
        "gilt": "0 0 20px rgba(200, 159, 94, 0.35)",
      },
      animation: {
        "fade-in": "fadeIn 1s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "seal-stamp": "sealStamp 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sealStamp: {
          "0%": { opacity: "0", transform: "scale(2) rotate(-15deg)" },
          "100%": { opacity: "1", transform: "scale(1) rotate(-6deg)" },
        },
      },
    },
  },
  plugins: [],
};

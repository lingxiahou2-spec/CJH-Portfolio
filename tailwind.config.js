/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#16120f",
        "ink-soft": "#332b25",
        rice: "#f6efe4",
        porcelain: "#edf4f1",
        jade: "#4f7569",
        "jade-dark": "#223e36",
        cinnabar: "#ff3f2f",
        gilt: "#c7a35b",
        dream: "#b9b2df",
        smoke: "#d7d0c5",
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "Inter",
          "Noto Serif SC",
          "Songti SC",
          "STSong",
          "serif",
        ],
      },
      boxShadow: {
        luxe: "0 24px 70px rgba(22, 18, 15, 0.16)",
        "jade-glow": "0 18px 60px rgba(79, 117, 105, 0.24)",
        "red-glow": "0 18px 54px rgba(255, 63, 47, 0.18)",
      },
      backgroundImage: {
        "rice-noise":
          "radial-gradient(circle at 20% 15%, rgba(255, 63, 47, 0.12), transparent 26%), radial-gradient(circle at 74% 8%, rgba(79, 117, 105, 0.22), transparent 28%), radial-gradient(circle at 48% 76%, rgba(185, 178, 223, 0.28), transparent 30%)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(0, -14px, 0) rotate(1deg)" },
        },
        pulseLine: {
          "0%, 100%": { opacity: "0.36", transform: "scaleX(0.86)" },
          "50%": { opacity: "1", transform: "scaleX(1)" },
        },
      },
      animation: {
        "float-slow": "floatSlow 9s ease-in-out infinite",
        "pulse-line": "pulseLine 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

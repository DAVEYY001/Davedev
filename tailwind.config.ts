import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#1D291C",
        moss: "#79866D",
        flax: "#C5C086",
      },
      fontFamily: {
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 70px rgba(197, 192, 134, 0.22)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) rotate(0deg)" },
          "50%": { transform: "translate3d(18px, -22px, 0) rotate(4deg)" },
        },
        scan: {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100%)" },
        },
        pulseRing: {
          "0%, 100%": { opacity: "0.2", transform: "scale(0.96)" },
          "50%": { opacity: "0.58", transform: "scale(1.04)" },
        },
      },
      animation: {
        drift: "drift 9s ease-in-out infinite",
        scan: "scan 3.8s linear infinite",
        pulseRing: "pulseRing 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

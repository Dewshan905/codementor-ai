import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 20px 80px rgba(15,23,42,0.18)"
      },
      colors: {
        ink: {
          950: "#050816",
          900: "#0B1020",
          800: "#121A2E"
        },
        accent: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c"
        }
      }
    }
  },
  plugins: []
} satisfies Config;
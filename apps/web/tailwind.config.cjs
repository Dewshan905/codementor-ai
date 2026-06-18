/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 0 1px rgba(148,163,184,0.2), 0 20px 60px rgba(15,23,42,0.35)"
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.08) 1px, transparent 1px)",
        hero: "radial-gradient(circle at top, rgba(56,189,248,0.28), transparent 36%), radial-gradient(circle at right, rgba(34,197,94,0.16), transparent 30%), linear-gradient(180deg, #020617 0%, #0f172a 100%)"
      },
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Menlo", "monospace"]
      }
    }
  },
  plugins: []
};

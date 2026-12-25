/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"],
      },
      colors: {
        primary: "#8B5CF6",
        darkBg: "#05040D",
        brand: {
          navy: "#15224B",
          navyDeep: "#0D1530",
          indigo: "#201F4D",
          purple: "#2B1B4E",
          plum: "#6B1D7B",
          plumDeep: "#3B1152",
          coral: "#F26B5B",
          coralHover: "#E55A49",
          violet: "#6D28D9",
          violetMid: "#7C3AED",
          violetDeep: "#5B21B6",
          ink: "#0F172A",
          slate: "#475569",
        },
        careers: {
          50: "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          900: "#1e1b4b",
        },
        tq: {
          navyDeep: "#0D1530",
          navy: "#15224B",
          indigo: "#201F4D",
          plum: "#2B1B4E",
          violet: "#6D28D9",
          magenta: "#B845D9",
          pink: "#F43F8E",
          gold: "#D8B467",
          goldSoft: "#FDE68A",
          ivory: "#FAF9FC",
          line: "#E2E8F0",
          ink: "#0F172A",
          slate: "#475569",
          muted: "#64748B",
        },
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(60% 60% at 50% 40%, rgba(139,92,246,0.25), rgba(5,4,13,0.95) 70%)",
      },
      boxShadow: {
        glow: "0 12px 32px -6px rgba(109, 40, 217, 0.36)",
        pillGlow: "0 10px 26px -5px rgba(184, 69, 217, 0.45)",
        navyGlow: "0 12px 28px -8px rgba(21, 34, 75, 0.25)",
        card: "0 28px 64px -16px rgba(8, 13, 35, 0.55)",
        tqCard: "0 18px 44px -24px rgba(13, 21, 48, 0.12)",
        tqStage: "0 32px 84px -28px rgba(13, 21, 48, 0.34)",
        portfolio: "0 10px 32px -10px rgba(15, 23, 42, 0.06)",
        portfolioHover: "0 24px 48px -12px rgba(109, 40, 217, 0.14)",
        soft: "0 4px 24px -4px rgba(15, 23, 42, 0.05)",
        softHover: "0 14px 34px -8px rgba(109, 40, 217, 0.12)",
      },
    },
  },
  plugins: [],
};


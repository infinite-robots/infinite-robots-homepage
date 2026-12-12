import type { Config } from "tailwindcss";

const config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#006cdd",
          dark: "#070b14",
          accent: "#0ca8d3",
          cyan: "#48d8ff",
          coral: "#f28b74",
          strong: "#005bb7",
          surface: "#0b1120",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-nunito-sans)",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: [
          "var(--font-space-grotesk)",
          "var(--font-nunito-sans)",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "var(--font-jetbrains-mono)",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "monospace",
        ],
      },
    },
  },
} satisfies Config;

export default config;

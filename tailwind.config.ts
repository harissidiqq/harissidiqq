import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#CFEAE0",
        paper: "#131B2B",
        line: "#2F4A63",
        muted: "#93B7BE",
        accent: "#5B91A3",
        surface: "#182236",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fade: {
        "0%": { opacity: "0" },
        "100%": { opacity: "1" },
        },
        pop: {
          "0%": { opacity: "0", transform: "translateY(12px) scale(0.98)" },
          "100%": { opacity: "1", transform: "none" },
        },
      },
      animation: {
        rise: "rise 0.6s ease-out both",
        fade: "fade 0.2s ease-out both",
        pop: "pop 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;

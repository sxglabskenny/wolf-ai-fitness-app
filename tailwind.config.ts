import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0b0d",
        "bg-elevated": "#111316",
        surface: "#16181c",
        "surface-2": "#1d2025",
        "surface-hover": "#22262b",
        border: {
          DEFAULT: "rgba(244,242,237,0.09)",
          strong: "rgba(244,242,237,0.16)",
        },
        ink: {
          DEFAULT: "#f3f1ec",
          dim: "#c8c9cb",
          muted: "#8d9094",
          faint: "#5a5d61",
        },
        accent: {
          DEFAULT: "#e7a33e",
          strong: "#ffc369",
          dim: "rgba(231,163,62,0.14)",
          line: "rgba(231,163,62,0.35)",
        },
        success: { DEFAULT: "#7bc79e", dim: "rgba(123,199,158,0.14)" },
        danger: { DEFAULT: "#e8674a", dim: "rgba(232,103,74,0.14)" },
      },
      fontFamily: {
        display: ["var(--font-manrope)", "Inter", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        lg: "26px",
        md: "18px",
        sm: "12px",
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.45s ease both",
      },
      maxWidth: {
        shell: "480px",
      },
    },
  },
  plugins: [],
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./user/**/*.{js,ts,jsx,tsx,mdx}",
    "./manager/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          light: "var(--color-primary-light)",
          50: "#eff6ff",
          100: "#dbeafe",
          500: "var(--color-primary)",
          600: "var(--color-primary-hover)",
          700: "#0066CC",
        },
        magenta: {
          DEFAULT: "var(--color-magenta)",
          hover: "var(--color-magenta-hover)",
        },
        surface: {
          DEFAULT: "var(--color-bg-surface)",
          page: "var(--color-bg-page)",
          muted: "var(--color-bg-muted)",
        },
        ink: {
          DEFAULT: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
        },
        brand: {
          blue: "var(--color-primary)",
          dark: "var(--color-dark)",
          gray: "var(--color-bg-muted)",
          lightGray: "#F9FAFB",
          border: "var(--color-border)",
          green: "var(--color-success)",
        },
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        "3xl": "20px",
      },
    },
  },
  plugins: [],
};
export default config;

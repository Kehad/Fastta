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
      colors: {
        primary: {
          50:  "#eff6ff",
          100: "#dbeafe",
          500: "#0084FF",
          600: "#0077E6",
          700: "#0066CC",
        },
        brand: {
          blue: "#0084FF",
          dark: "#121212",
          gray: "#F3F4F6",
          lightGray: "#F9FAFB",
          border: "#E5E7EB",
          green: "#00A86B",
        },
      },
      borderRadius: {
        xl:  "12px",
        "2xl": "16px",
        "3xl": "20px",
      },
    },
  },
  plugins: [],
};
export default config;

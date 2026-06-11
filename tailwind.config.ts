import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  "#F3F0FF",
          100: "#E5DEFF",
          400: "#9B8AFB",
          500: "#7B61FF",
          600: "#6344F5",
          700: "#4F32D6",
        },
        surface: "#E8E8F0",
        bubble: "#EBEBF5",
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

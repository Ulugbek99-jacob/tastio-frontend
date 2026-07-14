import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#FF4D00",
          50:  "#FFF5F2",
          100: "#FFE8DC",
          200: "#FFD4BA",
          400: "#FF7840",
          600: "#FF4D00",
          700: "#E64400",
          900: "#7A2400",
        },
        teal: {
          DEFAULT: "#00A67E",
          50:  "#E6F7F0",
          100: "#B3EDD6",
          600: "#00A67E",
          700: "#007A5C",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "20px",
      },
    },
  },
  plugins: [],
};

export default config;

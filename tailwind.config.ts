import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        navy: {
          950: "#030712",
          900: "#060914",
          800: "#0d1224",
          700: "#121929",
          600: "#1e2d4a",
        },
      },
      animation: {
        "float-dim": "floatDim 20s linear infinite",
        "float-mid": "floatMid 18s linear infinite",
        "float-bright": "floatBright 22s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;

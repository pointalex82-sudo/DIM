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
        ink: {
          DEFAULT: "#1D1D1F",
          deep: "#09090B",
          muted: "#6E6E73",
          subtle: "#86868B",
        },
        dim: {
          blue: "#1432FF",
          purple: "#8F12E6",
          pink: "#F200A6",
          dark: "#1D1D1F",
          surface: "#F5F5F7",
          line: "#E8E8ED",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        heading: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "dim-gradient": "linear-gradient(135deg, #1432FF 0%, #8F12E6 52%, #F200A6 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

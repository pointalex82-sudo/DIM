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
          DEFAULT: "#09090B",
          soft: "#18181B",
          muted: "#52525B",
          subtle: "#71717A",
        },
        dim: {
          blue: "#1432FF",
          purple: "#8F12E6",
          pink: "#F200A6",
          dark: "#09090B",
          surface: "#F4F4F6",
          line: "#E4E4E7",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Montserrat", "sans-serif"],
        heading: ["var(--font-heading)", "Montserrat", "sans-serif"],
        sans: ["var(--font-sans)", "Montserrat", "sans-serif"],
      },
      backgroundImage: {
        "dim-gradient": "linear-gradient(135deg, #1432FF 0%, #8F12E6 52%, #F200A6 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

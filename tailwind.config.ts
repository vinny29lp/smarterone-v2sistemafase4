import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0f2a5e",
          "blue-mid": "#1a3d8f",
          "blue-light": "#2d5be3",
          yellow: "#f5c400",
          "yellow-light": "#ffd93d",
        },
      },
    },
  },
  plugins: [],
};

export default config;

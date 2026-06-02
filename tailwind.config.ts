import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: "#07162f",
        ink: "#171717",
        charcoal: "#2b2b2b",
        gold: "#b88a32",
        sand: "#f3eee4",
        ivory: "#fbfaf7"
      },
      fontFamily: {
        serif: ["Georgia", "Times New Roman", "serif"],
        sans: ["Inter", "Arial", "sans-serif"]
      },
      boxShadow: {
        executive: "0 24px 80px rgba(7, 22, 47, 0.16)"
      }
    }
  },
  plugins: []
};

export default config;

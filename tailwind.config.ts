import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Brand (provided)
        ivory: "#F3F0EC",
        editorial: {
          DEFAULT: "#654661",
          // Derived tints/shades of #226192 for hover, borders and washes
          deep: "#402C40",
          soft: "#DFD3DF",
          wash: "#F0EAF0",
        },
        // Derived neutrals harmonised with the ivory base
        paper: "#FCFAF7",
        ink: "#302832",
        mute: "#635963",
        line: "#D5CCD3",
      },
      fontFamily: {
        display: ["Georgia", "'Times New Roman'", "serif"],
        sans: ["system-ui", "-apple-system", "'Segoe UI'", "Roboto", "sans-serif"],
      },
      borderRadius: {
        bento: "1.5rem",
      },
      boxShadow: {
        bento: "0 1px 0 rgba(22,32,43,0.04), 0 8px 24px -12px rgba(22,32,43,0.12)",
      },
    },
  },
  plugins: [],
};
export default config;

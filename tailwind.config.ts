import type { Config } from "tailwindcss";

const config: Config = {
  theme: {
    extend: {
      colors: {
        white: "#FFFFFF",
        "grey-light": "#F5F5F5",
        "grey-divider": "#EAEAEA",
        black: "#0A0A0A",
        "text-secondary": "#6B6B6B",
        olive: "#6B7D3C",
        "olive-dark": "#4F5A2A",
      },
      fontFamily: {
        sans: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        dot: ["DotMatrix", "monospace"],
      },
    },
  },
};

export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        landing: {
          bg: "#0A0A0A",
          card: "#171720",
          surface: "#1E1E28",
          border: "rgba(255,255,255,0.08)",
        },
        accent: {
          from: "#5C6DFF",
          to: "#9B70FF",
        },
      },
      backgroundImage: {
        "gradient-accent": "linear-gradient(135deg, #5C6DFF 0%, #9B70FF 100%)",
        "gradient-hero": "linear-gradient(180deg, rgba(92,109,255,0.06) 0%, #0A0A0A 40%)",
      },
    },
  },
  plugins: [],
};

export default config;

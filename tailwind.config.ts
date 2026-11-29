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
        servilia: {
          blue: "#0047FF",
          yellow: "#FFDE00",
          dark: "#0A0A0A",
          red: "#FF3B30",
          gray: "#F4F5F7",
        },
      },
      boxShadow: {
        bento: "0 10px 30px -5px rgba(0, 71, 255, 0.08)",
        card: "0 4px 20px rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};
export default config;

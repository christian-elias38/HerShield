import type { Config } from "tailwindcss";
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        plum: { DEFAULT: "#5a2347", deep: "#2d1124", soft: "#7a3b63" },
        sage: { DEFAULT: "#8fa88c", deep: "#4f6b4e", soft: "#dfe8dc" },
        cream: { DEFAULT: "#f8f1e7", deep: "#efe4d3" },
        peach: "#f0a98a",
        clay: "#b9684a",
      },
      fontFamily: { serif: ["var(--font-serif)", "Georgia", "serif"], sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      borderRadius: { card: "1.5rem" },
    },
  },
  plugins: [],
};
export default config;

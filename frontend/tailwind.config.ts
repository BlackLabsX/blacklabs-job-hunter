import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        fg: "var(--fg)",
        muted: "var(--muted)",
        line: "var(--line)",
        lime: "var(--lime)",
        limeink: "var(--lime-ink)",
        accent: "var(--accent-text)",
      },
      fontFamily: { sans: ["'Hanken Grotesk Variable'", "system-ui", "sans-serif"] },
      borderRadius: { card: "28px" },
    },
  },
  plugins: [],
};
export default config;

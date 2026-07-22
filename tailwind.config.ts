// Built With Love - AbuiBrahim
import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "var(--ink)", panel: "var(--panel)", accent: "var(--accent)", paper: "var(--paper)", muted: "var(--muted)" },
    fontFamily: { sans: ["Inter", "Arial", "sans-serif"], arabic: ["Arial", "sans-serif"], korean: ["Arial", "sans-serif"] }
  } }, plugins: []
};
export default config;

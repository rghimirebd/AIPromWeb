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
        background: "#0f0f0f",
        surface: "#121212",
        border: "rgba(255, 255, 255, 0.08)",
        muted: "#9ca3af",
        primary: "#53a6ff",
        secondary: "#8b5cf6",
      },
      boxShadow: {
        glow: "0 20px 60px rgba(83, 166, 255, 0.14)",
        card: "0 18px 50px rgba(0, 0, 0, 0.3)",
      },
      backgroundImage: {
        "cta-gradient": "linear-gradient(135deg, #53a6ff 0%, #8b5cf6 100%)",
        "hero-radial":
          "radial-gradient(circle at top, rgba(83,166,255,0.20), transparent 38%), radial-gradient(circle at right, rgba(139,92,246,0.16), transparent 28%)",
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};

export default config;

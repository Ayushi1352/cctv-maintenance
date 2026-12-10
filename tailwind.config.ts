import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
    },
    extend: {
      borderColor: {
        DEFAULT: "currentColor",
      },
      fontFamily: {
        // two font variables (see templates.json → common.theme.fonts): Manrope for text, Sora for titles
        sans: ["var(--font-primary)"],
        display: ["var(--font-display)"],
      },
      keyframes: {
        // the red "recording" dot
        rec: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.25" },
        },
        // the scan line that runs down the live camera tiles
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        rec: "rec 1.4s ease-in-out infinite",
        scan: "scan 4s linear infinite",
      },
    },
  },
  plugins: [
    // Variants built into Tailwind v4 that v3 does not have.
    plugin(({ addVariant }) => {
      addVariant("starting", "@starting-style");
    }),
  ],
};
export default config;

import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        base: "#11071F",
        surface: "#1A0B2E",
        "surface-2": "#251043",
        border: "#3B1D63",
        muted: "#C4B5DC",
        ink: "#FFFFFF",
        lavender: "#CCD6F6",
        cyan: {
          DEFAULT: "#A362FF",
          dim: "#7127BA"
        },
        amber: {
          DEFAULT: "#C084FC",
          dim: "#693B93"
        }
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "var(--font-poppins)", "sans-serif"],
        body: ["var(--font-poppins)", "var(--font-plus-jakarta)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"]
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgba(163,98,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(163,98,255,0.05) 1px, transparent 1px)"
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease forwards",
        blink: "blink 1s step-end infinite",
        scan: "scan 4s linear infinite"
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        }
      }
    }
  },
  plugins: []
};

export default config;

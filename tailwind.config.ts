import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",

  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./features/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#FAFAF9",
          dark: "#0F172A",
        },

        foreground: "#0F172A",

        primary: {
          DEFAULT: "#16A34A",
          foreground: "#FFFFFF",
        },

        accent: {
          DEFAULT: "#F59E0B",
          foreground: "#0F172A",
        },

        surface: {
          DEFAULT: "#FFFFFF",
          dark: "#1E293B",
        },

        muted: {
          DEFAULT: "#78716C",
          foreground: "#57534E",
        },

        border: {
          DEFAULT: "#E7E5E4",
          dark: "#334155",
        },

        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A",
        },

        popover: {
          DEFAULT: "#FFFFFF",
          foreground: "#0F172A",
        },

        input: "#E7E5E4",

        ring: "#16A34A",
      },

      fontFamily: {
        sans: [
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
      },

      animation: {
        "fade-up":
            "fadeUp 0.5s ease-out forwards",

        "pulse-soft":
            "pulseSoft 2s ease-in-out infinite",
      },

      keyframes: {
        fadeUp: {
          "0%": {
            opacity: "0",
            transform: "translateY(12px)",
          },

          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        pulseSoft: {
          "0%,100%": {
            opacity: "1",
          },

          "50%": {
            opacity: "0.7",
          },
        },
      },

      boxShadow: {
        card:
            "0 1px 3px rgba(15,23,42,0.06), 0 8px 24px rgba(15,23,42,0.04)",

        "card-dark":
            "0 1px 3px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.15)",
      },

      borderRadius: {
        lg: "12px",
        md: "10px",
        sm: "8px",
      },
    },
  },

  plugins: [],
};

export default config;
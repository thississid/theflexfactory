import type { Config } from "tailwindcss";

// Flex Factory – 70% dark, 20% white text, 10% yellow/orange accent
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#FFC300",
        "primary-variant": "#E6A700",
        secondary: "#FF6A00",
        "secondary-variant": "#CC5200",
        highlight: "#FFD700",
        background: "#0A0A0A",
        surface: "#141414",
        card: "#1F1F1F",
        border: "#2A2A2A",
        muted: "#A0A0A0",
        "on-background": "#FFFFFF",
        "on-primary": "#000000",
        "on-secondary": "#FFFFFF",
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(90deg, #FFC300 0%, #FF6A00 50%, #FFD700 100%)",
        "brand-gradient-flow":
          "linear-gradient(90deg, #FFC300 0%, #FF6A00 25%, #FFD700 50%, #FFC300 75%, #FF6A00 100%)",
        "hero-gradient-move":
          "linear-gradient(90deg, #FFC300 0%, #FF8C00 33%, #FF6A00 66%, #FFC300 100%)",
        "hero-glow-gradient":
          "linear-gradient(135deg, #FFC300 0%, #FF6A00 100%)",
      },
      backgroundSize: {
        "gradient-flow": "200% 100%",
        "200": "200% 200%",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(255, 106, 0, 0.4)",
        "glow-primary": "0 0 40px -10px rgba(255, 195, 0, 0.4)",
        "btn-glow": "0 6px 20px rgba(255, 106, 0, 0.4)",
        "hero-cta-glow": "0 6px 25px rgba(255, 106, 0, 0.45)",
        "card-glow": "0 10px 30px rgba(255, 106, 0, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out",
        "pulse-soft": "pulseSoft 2s ease-in-out infinite",
        "gradient-flow": "gradientFlow 2s ease infinite",
        "gradient-move": "gradientMove 6s ease infinite",
        "hero-title": "heroReveal 0.7s ease-out forwards",
        "hero-subtitle": "heroReveal 0.6s ease-out 0.2s forwards",
        "hero-cta": "heroReveal 0.6s ease-out 0.4s forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        gradientMove: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        heroReveal: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
        lift: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-4px)" },
        },
        gradientFlow: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
      transitionDuration: {
        200: "200ms",
      },
    },
  },
  plugins: [],
};

export default config;

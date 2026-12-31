import type { Config } from "tailwindcss";

/** Midnight Romance & Ivory Champagne (Awwwards 60-30-10): ivory #FBF9F5 · linen #F4F0EB · midnight navy #16213E / #1B2A4A · champagne gold #D4AF37 · blush #E2B8B8 · sage #7F967B */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ivory: { DEFAULT: "#FBF9F5", 100: "#FFFFFF", 200: "#F4F0EB", 300: "#E7DFD3" },
        midnight: { 950: "#10182C", 900: "#16213E", 800: "#1B2A4A", 700: "#4A5A75", 600: "#2C426B", 500: "#3E5A88" },
        dusty: { 100: "#F3F6FA", 200: "#E3EAF4", 300: "#C5D2E4", 400: "#98ACC7", 500: "#6B82A4" },
        silver: { 200: "#F4F0EB", 300: "#E6DDD0", 400: "#CEC3B4", 500: "#A89E90" },
        gold: { 200: "#F7EBD2", 300: "#E9D19E", 400: "#DFC07D", 500: "#D4AF37", 600: "#A88635" },
        rose: { 200: "#F9EAE9", 300: "#ECD1D0", 400: "#E2B8B8" },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      boxShadow: {
        soft: "0 12px 30px rgba(22, 33, 62, 0.08)",
        lift: "0 24px 56px -20px rgba(22, 33, 62, 0.2)",
        glow: "0 10px 26px rgba(22, 33, 62, 0.26)",
        polaroid: "0 4px 12px rgba(22,33,62,0.08), 0 18px 36px -14px rgba(22, 33, 62, 0.18)",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "fade-up": { from: { opacity: "0", transform: "translateY(18px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        twinkle: { "0%, 100%": { opacity: "0.2" }, "50%": { opacity: "1" } },
        "scroll-line": { "0%": { transform: "translateY(-100%)" }, "100%": { transform: "translateY(200%)" } },
        eq: { "0%, 100%": { transform: "scaleY(0.3)" }, "50%": { transform: "scaleY(1)" } },
        "bell-swing": { "0%, 100%": { transform: "rotate(-12deg)" }, "50%": { transform: "rotate(12deg)" } },
      },
      animation: {
        marquee: "marquee 36s linear infinite",
        "fade-up": "fade-up 0.6s ease-out both",
        twinkle: "twinkle 3s ease-in-out infinite",
        "scroll-line": "scroll-line 1.8s ease-in-out infinite",
        eq: "eq 1s ease-in-out infinite",
        "bell-swing": "bell-swing 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;

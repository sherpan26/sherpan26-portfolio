import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Warm paper tones for the light theme
        cream: {
          DEFAULT: "#f6f3ea",
          soft: "#fbf9f3",
          deep: "#eee9da",
        },
        // Muted gold/sand used for the "learning" accents
        sand: {
          100: "#f8f1dd",
          200: "#f0e3c0",
          300: "#e0cb95",
          400: "#c9ad66",
        },
        // Core forest green scale
        forest: {
          50: "#f2f6f0",
          100: "#e0ebdc",
          200: "#c3d7bb",
          300: "#9cba92",
          400: "#739b68",
          500: "#527d49",
          600: "#3e6338",
          700: "#32502e",
          800: "#2a4127",
          900: "#223521",
          950: "#0f1d10",
        },
        moss: {
          300: "#bccaa9",
          400: "#9eb284",
          500: "#7f9766",
          600: "#65794f",
        },
        // Near-black green for dark surfaces / text
        ink: {
          DEFAULT: "#15211a",
          soft: "#415046",
          mute: "#6b7a70",
        },
        // Dark-mode surfaces
        night: {
          DEFAULT: "#0b130e",
          card: "#121d15",
          edge: "#223026",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", ...defaultTheme.fontFamily.sans],
        serif: ["var(--font-serif)", "Georgia", ...defaultTheme.fontFamily.serif],
        mono: ["var(--font-mono)", ...defaultTheme.fontFamily.mono],
      },
      boxShadow: {
        soft: "0 10px 30px -10px rgba(21, 33, 26, 0.12)",
        lift: "0 24px 50px -16px rgba(21, 33, 26, 0.22)",
        "glow-green": "0 0 50px -8px rgba(82, 125, 73, 0.45)",
        card: "0 1px 2px rgba(21,33,26,0.05), 0 12px 32px -12px rgba(21,33,26,0.14)",
        // Deep cinematic lift for media framed against the forest photo
        cinematic:
          "0 1px 0 rgba(255,255,255,0.08) inset, 0 30px 70px -20px rgba(8,15,10,0.65)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        // Slow horizontal fog drift across the hero photo
        mist: {
          "0%": { transform: "translateX(-4%)" },
          "100%": { transform: "translateX(4%)" },
        },
        // Moisture specks rising through the light shaft
        "drift-up": {
          "0%": { transform: "translateY(12px)", opacity: "0" },
          "20%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { transform: "translateY(-70px)", opacity: "0" },
        },
        // Diagonal glass sheen sweeping the hero media frame
        sheen: {
          "0%, 55%": { transform: "translateX(-130%) skewX(-14deg)" },
          "100%": { transform: "translateX(230%) skewX(-14deg)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        mist: "mist 60s ease-in-out infinite alternate",
        "mist-slow": "mist 90s ease-in-out infinite alternate-reverse",
        sheen: "sheen 9s ease-in-out infinite",
        // Per-particle duration/delay overridden inline
        "drift-up": "drift-up 14s linear infinite",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(ellipse 80% 60% at 70% 20%, rgba(124,154,104,0.18), transparent)",
        // Soft edge darkening that keeps focus on the hero copy
        vignette:
          "radial-gradient(ellipse 90% 75% at 50% 40%, transparent 55%, rgba(8,15,10,0.55) 100%)",
        // Horizontal fog band layered over the photo
        "mist-band":
          "linear-gradient(105deg, transparent 0%, rgba(214,224,206,0.10) 30%, rgba(214,224,206,0.16) 50%, rgba(214,224,206,0.08) 70%, transparent 100%)",
      },
    },
  },
  plugins: [],
};

export default config;

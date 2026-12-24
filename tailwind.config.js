/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#FF6200",
          bright: "#FFA700",
          tint: "#FFF1E0",
          dark: "#E04E00",
        },
        ink: {
          DEFAULT: "#081C44",
          light: "#122D66",
        },
        canvas: "#FFFDF5",
        surface: "#FFFFFF",
        line: "#EDE4D0",
        muted: "#5A657A",
        fresh: {
          DEFAULT: "#39A818",
          dark: "#267A0D",
          tint: "#E9F7E4",
        },
        offer: {
          DEFAULT: "#E5482E",
          tint: "#FEECE9",
        },
        "custom-dark-blue": "#081C44",
        "custom-orange": "#FF6200",
        "custom-hover-blue": "#122D66",
        "custom-light-orange": "#FFF1E0",
      },
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(8, 28, 68, 0.12)",
        card: "0 18px 45px -20px rgba(8, 28, 68, 0.18)",
        brand: "0 14px 30px -10px rgba(255, 98, 0, 0.42)",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        floatDelayed: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(8px)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.15)", opacity: "0" },
          "100%": { transform: "scale(1.15)", opacity: "0" },
        },
      },
      animation: {
        "float-slow": "floatSlow 5s ease-in-out infinite",
        "float-delayed": "floatDelayed 6s ease-in-out infinite",
        "pulse-ring": "pulseRing 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [],
};

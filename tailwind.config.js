/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          primary: "#A663CC",
          dark: "#7B2FBE",
          glow: "rgba(166,99,204,0.4)",
        },
        cyan: {
          neon: "#00D4FF",
        },
        pink: {
          neon: "#FF2D9E",
        },
        bg: {
          base: "#04020A",
          card: "#080514",
        },
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        rajdhani: ["Rajdhani", "sans-serif"],
        exo: ["Exo 2", "sans-serif"],
      },
      keyframes: {
        gradShift: {
          "0%": { backgroundPosition: "0% center" },
          "100%": { backgroundPosition: "300% center" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.7)" },
        },
        liquidShine: {
  "0%": { transform: "translateX(-100%)" },
  "100%": { transform: "translateX(100%)" },
},
      },
      animation: {
        "gradient-shift": "gradShift 3s linear infinite",
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        "liquid-shine": "liquidShine 6s linear infinite",
      },
      boxShadow: {
        "neon-purple": "0 0 20px rgba(166, 99, 204, 0.4)",
        "neon-purple-lg": "0 0 40px rgba(166, 99, 204, 0.7), 0 0 80px rgba(166, 99, 204, 0.3)",
        "neon-cyan": "0 0 20px rgba(0, 212, 255, 0.3)",
      },
    },
  },
  plugins: [],
};

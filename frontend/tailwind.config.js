/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "sans-serif"],
        heading: ["Sora", "sans-serif"]
      },
      colors: {
        brand: {
          50: "#fff8ed",
          100: "#fef1d8",
          200: "#fce0af",
          300: "#f8c870",
          400: "#f3aa38",
          500: "#ef8f18",
          600: "#d87612",
          700: "#b25c12",
          800: "#8f4815",
          900: "#753d15"
        },
        ink: "#1e293b",
        mist: "#f8fafc",
        pine: "#0f766e"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.08)",
        glow: "0 15px 50px rgba(239, 143, 24, 0.25)"
      },
      backgroundImage: {
        "market-grid":
          "radial-gradient(circle at top left, rgba(251, 191, 36, 0.14), transparent 36%), radial-gradient(circle at 80% 20%, rgba(13, 148, 136, 0.18), transparent 32%), linear-gradient(135deg, rgba(255,255,255,0.95), rgba(248,250,252,0.85))"
      },
      keyframes: {
        rise: {
          "0%": { opacity: 0, transform: "translateY(20px)" },
          "100%": { opacity: 1, transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-300px 0" },
          "100%": { backgroundPosition: "300px 0" }
        }
      },
      animation: {
        rise: "rise 0.6s ease-out",
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 1.7s linear infinite"
      }
    }
  },
  plugins: []
};

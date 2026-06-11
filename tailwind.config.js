/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#faf9fe",
        "surface-primary": "#ffffff",
        "surface-secondary": "#f2f2f7",
        "surface-elevated": "#f4f3f8",
        "surface-high": "#e9e7ed",
        "text-primary": "#1a1b1f",
        "text-secondary": "#414755",
        "outline-soft": "#c1c6d7",
        primary: "#007aff",
        "primary-deep": "#0058bc",
        secondary: "#5856d6",
        tertiary: "#af52de",
        success: "#34c759",
        warning: "#ff9500",
        danger: "#ff3b30"
      },
      boxShadow: {
        soft: "0 4px 12px rgba(0, 0, 0, 0.04)",
        lift: "0 18px 45px rgba(0, 0, 0, 0.12)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

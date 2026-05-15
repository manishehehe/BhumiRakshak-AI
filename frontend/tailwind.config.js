/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f7f2e5",
        panel: "#eff2e9",
        surface: "#fffffc",
        border: "#d8e0d1",
        primary: "#1d543a",
        "primary-dark": "#123b28",
        "light-green": "#dff1e1",
        "text-primary": "#1e2821",
        "text-secondary": "#637063",
      },
      boxShadow: {
        panel: "0 18px 50px rgba(18, 59, 40, 0.08)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

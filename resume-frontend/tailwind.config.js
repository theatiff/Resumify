import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "Georgia", "serif"],
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        resumify: {
          primary: "#87A968",
          "primary-content": "#2f1f14",
          secondary: "#5A3E2B",
          "secondary-content": "#ffffff",
          accent: "#a9c48c",
          "accent-content": "#2f1f14",
          neutral: "#5A3E2B",
          "base-100": "#ffffff",
          "base-200": "#f6f2ea",
          "base-300": "#e5dccd",
          "base-content": "#3b2a1d",
          info: "#6a8fa8",
          success: "#87A968",
          warning: "#d9a441",
          error: "#b94a3c",
          "--rounded-btn": "0.75rem",
          "--rounded-box": "1rem",
        },
      },
    ],
  },
};

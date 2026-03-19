/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#37c6ff",
        accent2: "#ffb244",
      },
    },
  },
  plugins: [],
};

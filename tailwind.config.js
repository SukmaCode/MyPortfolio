/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        dmsansregular: ["DMSans-Regular", "sans-serif"],
      },
    },
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090B12",
        panel: "#11141E",
        lilac: "#847AFF",
        canvas: "#F4F1EA",
      },
    },
  },
  plugins: [],
};

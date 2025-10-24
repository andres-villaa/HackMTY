module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
    // Include material-tailwind package so Tailwind generates classes used by the library
    "./node_modules/@material-tailwind/react/**/*.js",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}

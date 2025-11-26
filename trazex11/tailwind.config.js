/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx}", // ✅ JS or JSX
    "./app/**/*.{js,jsx}", // ✅ if using Expo Router
    "./components/**/*.{js,jsx}", // ✅ your component folder
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#78B3CE", // رنگ اصلی
          blue: "#2885b9",
          light: "#C9E6F0",  // نسخه روشن‌تر
        },
        secondary: {
          DEFAULT: "#F96E2A",
        },
        neutral: {
          DEFAULT: "#FBF8EF",
        },
      },
      fontFamily: {
        custom: ['Tanha', 'sans-serif'], // اضافه کردن فونت سفارشی
      },
    },
  },
  plugins: [],
}
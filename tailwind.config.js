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
        vazir: ['Vazir', 'sans-serif'],
      },
    },
  },
  plugins: [],
  corePlugins: {
    preflight: true, // اطمینان از اعمال استایل‌های پایه
  },
  safelist: [
    "bg-primary", "text-primary", "bg-secondary", "text-secondary", 
    "bg-neutral", "text-neutral", "font-vazir"
  ], // جلوگیری از حذف کلاس‌های پرکاربرد
}

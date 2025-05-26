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
          blue: "#1662a3",
          light: "#C9E6F0",  // نسخه روشن‌تر
        },
        secondary: {
          DEFAULT: "#00a491",
        },
        neutral: {
          DEFAULT: "#FBF8EF",
        },
      },
      fontFamily: {
        vazir: ['Vazir', 'sans-serif'],
      },
      keyframes: {
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-4px)' },
          '40%': { transform: 'translateX(4px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' },
        },
      },
      animation: {
        shake: 'shake 0.5s ease-in-out',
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
  ],
}

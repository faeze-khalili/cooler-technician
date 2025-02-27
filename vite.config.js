// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'
// import compress from 'vite-plugin-compression'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(), compress()],  // پلاگین‌ها را در یک آرایه قرار دهید
//   build: {
//     minify: 'terser',  // برای مینیفای کردن کدها
//     sourcemap: false,
//     treeshake: true,
//   },
//   optimizeDeps: {
//     exclude: ["framer-motion", "devextreme-react"], // 👈 جلوگیری از پردازش این پکیج‌ها
//   },
// })
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import compress from "vite-plugin-compression";

export default defineConfig({
  plugins: [react(), compress({ algorithm: "gzip" })], // ✅ مشخص کردن الگوریتم gzip
  build: {
    minify: "terser",
    sourcemap: false,
    treeshake: true,
    // chunkSizeWarningLimit: 500, // 🚀 هشدار برای چانک‌های بزرگ را کمتر کن
  },
  optimizeDeps: {
    exclude: ["framer-motion"],
  },
  define: {
    'module': {}, // جلوگیری از خطای module is not defined
  },
});

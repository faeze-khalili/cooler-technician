
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import compress from "vite-plugin-compression";

export default defineConfig({
  plugins: [
    react(),
    compress({ algorithm: "gzip" }), // ✅ فعال‌سازی Gzip برای کاهش حجم فایل‌ها

  ],
  
  build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/devextreme-react")) {
              return "devextreme-chunk"; // DevExtreme رو جدا کن
            }
            if (id.includes("node_modules")) {
              return "vendor"; // کتابخانه‌های جانبی رو جدا کن
            }
            if (id.includes("dashboard")) {
              return "dashboard-chunk"; // صفحه‌های داشبورد رو جدا کن
            }
          }
        }
      },
    
    
    minify: "terser", // ✅ بهینه‌سازی Minify با Terser
    terserOptions: {
      compress: { drop_console: true }, // حذف console.log
      mangle: true
    },
    sourcemap: false, // ✅ غیرفعال‌سازی Sourcemap برای کاهش حجم خروجی
    treeshake: true, // ✅ فعال‌سازی Tree-shaking
    chunkSizeWarningLimit: 800, // 🚀 هشدار چانک‌های بزرگ را کاهش بده
    commonjsOptions: {
      transformMixedEsModules: true, // ✅ رفع مشکل require() در CommonJS
    },
  },

  optimizeDeps: {
    include: [], // ✅ در صورت نیاز پکیج‌های خاصی را Pre-bundle کن
  },

  define: {
    "process.env": {}, // ✅ جلوگیری از خطای process is not defined در React
  },
});






import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import compress from "vite-plugin-compression";

export default defineConfig(({ mode }) => ({
  base: "/", // ✅ جلوگیری از مشکلات مسیر در بیلد

  plugins: [
    react(),
    compress({ algorithm: "gzip" }), // ✅ Gzip برای کاهش حجم بیلد
    compress({ algorithm: "brotliCompress" }) // ✅ Brotli برای بهینه‌سازی بیشتر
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
    
    minify: "terser", // ✅ Minify با Terser
    terserOptions: {
      compress: { drop_console: true }, // حذف console.log
      mangle: true
    },
    sourcemap: false, // ✅ کاهش حجم خروجی
    treeshake: true, // ✅ حذف کدهای بدون استفاده
    chunkSizeWarningLimit: 800, // 🚀 هشدار چانک‌های بزرگ را کاهش بده
    commonjsOptions: {
      transformMixedEsModules: true, // ✅ رفع مشکل require() در CommonJS
    },

    assetsInlineLimit: 4096, // ✅ کاهش تعداد درخواست‌های HTTP
    preload: true, // ✅ افزایش سرعت لود چانک‌ها
  },

  server: {
    historyApiFallback: true, // ✅ حل مشکل 404 بعد از رفرش
    proxy: mode === "development" ? {
      "/api": {
        target: "https://ecoolapi.ecool.myways.pro",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    } : {},
  },

  optimizeDeps: {
    include: [], // ✅ بسته‌های خاصی را Pre-bundle کن
  },

  define: {
    "process.env": {}, // ✅ جلوگیری از خطای process is not defined در React
  },
}));


// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import compress from "vite-plugin-compression";


// export default defineConfig({
//   plugins: [
//     react(),
//     compress({ algorithm: "brotliCompress" }) // ✅ Brotli برای بهینه‌سازی بیشتر
//   ],
//   build: {
//     sourcemap: false, 
//     minify: true,   
//     commonjsOptions: {
//       transformMixedEsModules: true,
//     },
//   },
//   server: {
//     historyApiFallback: true,
//   },
//   define: {
//     global: 'window',
//   },
// });

// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import compress from "vite-plugin-compression";
// import strip from "@rollup/plugin-strip"; // برای حذف console و debugger

// export default defineConfig({
//   plugins: [
//     react(),
//     compress({ algorithm: "brotliCompress" }),
//     strip({ // این پلاگین rollup هست
//       include: '**/*.(js|ts|jsx|tsx)', // فایل‌هایی که اعمال بشه
//       // functions: ['console.*', 'assert.*', 'debug', 'alert'], // چیزایی که میخوای حذف بشه
//       debugger: true, // دیباگر هم پاک بشه
//     }),
//   ],
//   build: {
//     sourcemap: false,
//     minify: 'esbuild', // یا 'terser' برای فشرده‌سازی قوی‌تر
//     commonjsOptions: {
//       transformMixedEsModules: true,
//     },
//     rollupOptions: {
//       output: {
//         comments: false, // کامنت‌ها رو حذف کنه
//       },
//     },
//     terserOptions: { // فقط وقتی minify: 'terser' باشه فعال میشه
//       compress: {
//         drop_console: false,
//         drop_debugger: true,
//       },
//       format: {
//         comments: false,
//       },
//     },
//   },
//   server: {
//     historyApiFallback: true,
//   },
//   define: {
//     global: 'window',
//   },
// });
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import compress from 'vite-plugin-compression';
import strip from '@rollup/plugin-strip';
import path from 'path';

const isProduction = process.env.NODE_ENV === 'production';

export default defineConfig({
  plugins: [
    react(),
    compress({ algorithm: 'brotliCompress' }),
    ...(isProduction
      ? [strip({
          include: ['**/*.js', '**/*.ts', '**/*.jsx', '**/*.tsx'],
          functions: ['console.*', 'assert.*', 'debug', 'alert'],
          debugger: true,
        })]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    global: 'window',
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
    include: ['**/*.{test,spec}.{js,jsx,ts,tsx}'],
  },
  build: {
    sourcemap: false,
    minify: 'terser',
    commonjsOptions: {
      transformMixedEsModules: true,
    },
    rollupOptions: {
      output: {
        comments: false,
      },
      onwarn(warning, warn) {
        if (warning.code !== 'UNUSED_EXTERNAL_IMPORT') {
          warn(warning)
        }
      },
    },
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
      format: {
        comments: false,
      },
    },
  },

  server: {
    historyApiFallback: true, 
  },
});

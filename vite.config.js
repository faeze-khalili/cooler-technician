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
    outDir: 'dist', 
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
    host: '0.0.0.0', 
    port: 5173,
  },

  base: './', 
});
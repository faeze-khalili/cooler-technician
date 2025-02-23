import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import compress from 'vite-plugin-compression'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), compress()],  // پلاگین‌ها را در یک آرایه قرار دهید
  build: {
    minify: 'terser',  // برای مینیفای کردن کدها
  },
})

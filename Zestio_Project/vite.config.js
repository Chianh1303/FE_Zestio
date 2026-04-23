import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,        // Ép chạy cổng 5174
    strictPort: true,  // Nếu cổng này bị chiếm thì báo lỗi chứ không tự nhảy cổng khác
  }
})
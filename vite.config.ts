import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

export default defineConfig({
  // 打包为单文件 HTML，双击即可离线使用
  plugins: [react(), viteSingleFile()],
  server: {
    port: 5173,
    host: true,
  },
})

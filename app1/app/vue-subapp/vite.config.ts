import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import qiankun from 'vite-plugin-qiankun'
import { resolve } from 'path'

// 【关键】子项目配置
export default defineConfig({
  plugins: [
    vue(),
    // 【关键】子应用名称
    qiankun('vue-subapp', { useDevMode: true })
  ],
  resolve: {
    alias: { '@': resolve(__dirname, 'src') }
  },
  server: {
    port: 5001,
    headers: {
      // 【关键】允许跨域
      'Access-Control-Allow-Origin': '*'
    }
  }
})

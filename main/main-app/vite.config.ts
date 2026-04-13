import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import qiankun from 'vite-plugin-qiankun'
import { resolve } from 'path'

// 【关键】主应用配置
export default defineConfig({
  plugins: [
    vue(),
    // 【关键】主应用也需要配置 qiankun 插件
    qiankun('main-app', { useDevMode: true })
  ],
  resolve: {
    alias: { '@': resolve(__dirname, 'src') }
  },
  server: {
    port: 5000,
    headers: {
      // 【关键】允许跨域访问子应用
      'Access-Control-Allow-Origin': '*'
    }
  }
})

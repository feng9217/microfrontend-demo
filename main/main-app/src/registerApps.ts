/**
 * 【关键文件】注册所有子应用
 *
 * 使用 pnpm workspaces 管理的 Monorepo 微前端架构
 */

import { registerMicroApps, start, setDefaultMountApp } from 'qiankun'
import type { Router } from 'vue-router'

// 【关键】子应用配置列表
const apps = [
  {
    name: 'vue-subapp',
    entry: '//localhost:5001',
    container: '#vue-container',
    activeRule: '/vue-subapp'
  }
]

// 【关键】注册子应用函数
export const registerApps = (router: Router) => {
  registerMicroApps(apps, {
    beforeMount: [(app) => console.log(`[主应用] before mount: ${app.name}`)],
    afterMount: [(app) => console.log(`[主应用] after mount: ${app.name}`)]
  })

  setDefaultMountApp('/vue-subapp')

  start({
    prefetch: 'all',
    singular: false
  })
}

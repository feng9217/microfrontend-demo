import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
// 【关键】导入子应用注册
import { registerApps } from './registerApps'

// 【关键】render 函数 - 渲染主应用
const render = (container?: string | Element) => {
  const app = createApp(App)

  // 【关键】主应用路由配置
  const router = createRouter({
    history: createWebHistory(qiankunWindow.__POWERED_BY_QIANKUN__ ? '/main' : '/'),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: () => import('./views/Home.vue') },
      { path: '/about', component: () => import('./views/About.vue') }
    ]
  })

  app.use(router)

  if (container) {
    app.mount(container)
  } else {
    app.mount('#app')
  }

  // 【关键】注册所有子应用
  registerApps(router)
}

// 【关键】独立运行（直接访问主应用时）
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

// 【关键】qiankun 生命周期 - 当主应用作为子应用被加载时
renderWithQiankun({
  mount(props) {
    console.log('[main-app] mount', props)
    render(props.container?.querySelector('#app') || '#app')
  },
  bootstrap() {
    console.log('[main-app] bootstrap')
  },
  unmount() {
    console.log('[main-app] unmount')
  }
})

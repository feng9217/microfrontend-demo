/**
 * 【关键文件】Vue 子应用入口
 */

import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'

const render = (container?: string | Element) => {
  const app = createApp(App)

  // 【关键】路由 basename
  const basename = qiankunWindow.__POWERED_BY_QIANKUN__ ? '/vue-subapp' : '/'

  const router = createRouter({
    history: createWebHistory(basename),
    routes: [
      { path: '/', redirect: '/home' },
      { path: '/home', component: () => import('./views/Home.vue') }
    ]
  })

  app.use(router)
  app.mount(container || '#app')
}

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

renderWithQiankun({
  mount(props) {
    console.log('[vue-subapp] mount', props)
    // 【关键】props.container 已经是 #vue-container DOM 元素，直接挂载
    render(props.container)
  },
  bootstrap() { console.log('[vue-subapp] bootstrap') },
  unmount() { console.log('[vue-subapp] unmount') }
})

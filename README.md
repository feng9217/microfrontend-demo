# Monorepo + 微前端项目

基于 pnpm workspaces 管理的 Monorepo 微前端架构项目。

## 项目结构

```
microfrontend-demo/
├── main/                     # 【主应用】主应用入口
│   └── main-app/            # 主应用代码
│       ├── src/
│       │   ├── main.ts      # 入口文件
│       │   ├── App.vue
│       │   ├── registerApps.ts  # 【关键】注册子应用
│       │   └── views/
│       ├── package.json
│       └── vite.config.ts
│
├── app1/                    # 【子应用1】
│   └── app/
│       └── vue-subapp/     # 【子项目】Vue 子应用
│           ├── src/
│           │   ├── main.ts  # 【关键】导出 qiankun 生命周期
│           │   ├── App.vue
│           │   └── views/
│           ├── package.json
│           └── vite.config.ts
│
├── app2/                    # 【子应用2】（可扩展）
├── app3/                    # 【子应用3】（可扩展）
│
├── pnpm-workspace.yaml      # 【关键】workspace 配置
└── package.json            # 根 package.json
```

## 架构图

```
┌─────────────────────────────────────────────────────────────┐
│                     主应用 (main/main-app)                    │
│  ┌─────────────────────────────────────────────────────┐  │
│  │                 registerMicroApps()                    │  │
│  │  • 注册 app1/vue-subapp                              │  │
│  └─────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      app1/vue-subapp                         │
│  • 独立运行: http://localhost:5001                          │
│  • 被加载: /vue-subapp 路由                                 │
└─────────────────────────────────────────────────────────────┘
```

## 关键配置

### 1. pnpm-workspace.yaml

```yaml
packages:
  - 'main/*'           # 主应用
  - 'app1/app/*'      # app1 下的所有子项目
  - 'app2/app/*'      # app2 下的所有子项目
  - 'app3/app/*'      # app3 下的所有子项目
```

### 2. 主应用注册子应用 (main/main-app/src/registerApps.ts)

```typescript
import { registerMicroApps, start } from 'qiankun'

registerMicroApps([
  {
    name: 'vue-subapp',
    entry: '//localhost:5001',
    container: '#vue-container',
    activeRule: '/vue-subapp'
  }
])

start({ prefetch: 'all', singular: false })
```

### 3. 子应用入口 (app1/app/vue-subapp/src/main.ts)

```typescript
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper'

const render = (container?: string | Element) => {
  const app = createApp(App)
  const router = createRouter({
    history: createWebHistory(qiankunWindow.__POWERED_BY_QIANKUN__ ? '/vue-subapp' : '/'),
    // ...
  })
  app.use(router)
  app.mount(container || '#app')
}

if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  render()
}

renderWithQiankun({
  mount(props) { render(props.container) },
  bootstrap() { console.log('[vue-subapp] bootstrap') },
  unmount() { console.log('[vue-subapp] unmount') }
})
```

## 快速开始

```bash
# 进入项目目录
cd /Users/dianeqiafan/codeProjects/microfrontend-demo

# 安装依赖
pnpm install

# 启动所有项目
pnpm dev

# 或单独启动
pnpm dev:main      # 启动主应用 (端口 5000)
pnpm dev:vue       # 启动 Vue 子应用 (端口 5001)
```

## 端口分配

| 应用 | 端口 | 说明 |
|------|------|------|
| main-app | 5000 | 主应用 |
| vue-subapp | 5001 | Vue 子应用 |

## 与 qiankun-standalone / garfish-standalone 对比

| 特性 | microfrontend-demo | qiankun-standalone | garfish-standalone |
|------|-------------------|-------------------|-------------------|
| 架构 | Monorepo + 微前端 | 微前端 | 微前端 |
| 依赖管理 | pnpm workspaces | 独立项目 | 独立项目 |
| 共享 node_modules | ✅ 是 | ❌ 否 | ❌ 否 |
| 子项目独立运行 | ✅ 支持 | ✅ 支持 | ✅ 支持 |

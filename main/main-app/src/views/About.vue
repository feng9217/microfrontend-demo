<template>
  <div class="about">
    <h2>关于 Monorepo + 微前端</h2>

    <div class="section">
      <h3>什么是 Monorepo？</h3>
      <p>Monorepo 是一种项目架构方式，将多个相关项目放在同一个代码仓库中管理。通过 pnpm workspaces 或 yarn workspaces 实现依赖共享和统一构建。</p>
    </div>

    <div class="section">
      <h3>什么是微前端？</h3>
      <p>微前端是将微服务理念应用于前端的方法，将大型应用拆分为多个独立、可管理的子应用，每个子应用可以独立开发、测试和部署。</p>
    </div>

    <div class="section">
      <h3>结合的优势</h3>
      <ul>
        <li>📦 <strong>依赖共享</strong> - 所有项目共享同一个 node_modules，节省磁盘空间</li>
        <li>🔧 <strong>统一工具链</strong> - 统一的构建、测试、部署流程</li>
        <li>🚀 <strong>独立部署</strong> - 子项目可独立开发，也可整体部署</li>
        <li>📈 <strong>扩展性强</strong> - 容易添加新的子项目或子应用</li>
      </ul>
    </div>

    <div class="section">
      <h3>项目结构</h3>
      <pre>
microfrontend-demo/
├── main/                     # 主应用
│   └── main-app/            # 主应用代码
├── app1/                    # 子应用1
│   └── app/
│       └── vue-subapp/     # Vue 子项目
├── app2/                    # 子应用2
├── app3/                    # 子应用3
├── pnpm-workspace.yaml      # workspace 配置
└── package.json            # 根 package.json</pre>
    </div>
  </div>
</template>

<style scoped>
.about h2 { color: #667eea; margin-bottom: 1.5rem; }
.section { background: white; padding: 1.5rem; border-radius: 10px; margin-bottom: 1.5rem; }
.section h3 { color: #667eea; margin-bottom: 1rem; }
.section p { color: #555; line-height: 1.8; }
.section ul { list-style: none; padding: 0; }
.section li { padding: 0.75rem 0; border-bottom: 1px solid #f0f0f0; color: #555; }
.section li:last-child { border-bottom: none; }
.section pre { background: #1e1e1e; color: #d4d4d4; padding: 1rem; border-radius: 8px; overflow-x: auto; line-height: 1.6; }
</style>

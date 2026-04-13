<template>
  <div class="home">
    <h2>欢迎使用 Monorepo + 微前端</h2>
    <p class="subtitle">基于 pnpm workspaces 管理的 Monorepo 微前端架构</p>

    <div class="info-cards">
      <div class="card">
        <h3>项目结构</h3>
        <ul>
          <li><code>main/</code> - 主应用</li>
          <li><code>app1/</code> - 子应用1 (vue-subapp)</li>
          <li><code>app2/</code> - 子应用2</li>
          <li><code>app3/</code> - 子应用3</li>
        </ul>
      </div>

      <div class="card">
        <h3>技术栈</h3>
        <div class="tags">
          <span class="tag">Vue 3</span>
          <span class="tag">Vue Router</span>
          <span class="tag">Vite</span>
          <span class="tag">Qiankun</span>
          <span class="tag">pnpm workspaces</span>
        </div>
      </div>

      <div class="card">
        <h3>快速开始</h3>
        <pre>pnpm install
pnpm dev</pre>
      </div>

      <div class="card">
        <h3>Monorepo 优势</h3>
        <ul>
          <li>依赖共享 - 所有项目共享 node_modules</li>
          <li>统一管理 - 一个仓库管理多项目</li>
          <li>独立开发 - 子项目可独立运行</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home h2 { color: #667eea; margin-bottom: 0.5rem; }
.subtitle { color: #666; margin-bottom: 2rem; }
.info-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; }
.card { background: white; padding: 1.5rem; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); }
.card h3 { color: #667eea; margin-bottom: 1rem; }
.card ul { list-style: none; padding: 0; }
.card li { padding: 0.5rem 0; color: #555; border-bottom: 1px solid #f0f0f0; }
.card li:last-child { border-bottom: none; }
.card code { background: #f0f0f0; padding: 0.2rem 0.5rem; border-radius: 4px; color: #667eea; }
.tags { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.tag { background: #e8f0fe; color: #667eea; padding: 0.4rem 0.8rem; border-radius: 20px; font-size: 0.85rem; }
.card pre { background: #1e1e1e; color: #d4d4d4; padding: 1rem; border-radius: 6px; overflow-x: auto; font-size: 0.9rem; }
</style>

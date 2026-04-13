<template>
  <div class="home">
    <h3>Vue 子应用首页</h3>
    <p>这是一个基于 Monorepo + Qiankun 架构的 Vue 3 子应用。</p>

    <div class="features">
      <div class="feature">
        <h4>独立运行</h4>
        <p>可以独立开发和部署</p>
      </div>
      <div class="feature">
        <h4>无缝集成</h4>
        <p>通过 Qiankun 与主应用集成</p>
      </div>
      <div class="feature">
        <h4>依赖共享</h4>
        <p>使用 pnpm workspaces 共享 node_modules</p>
      </div>
    </div>

    <div class="info">
      <p>当前路由: <code>{{ $route.path }}</code></p>
      <p>环境: <code>{{ isPoweredByQiankun ? 'Qiankun 环境' : '独立运行' }}</code></p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const isPoweredByQiankun = computed(() => {
  // @ts-ignore
  return window.__POWERED_BY_QIANKUN__
})
</script>

<style scoped>
h3 { color: #4caf50; margin-bottom: 0.75rem; }
.features { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin: 1rem 0; }
.feature { background: #e8f5e9; padding: 1rem; border-radius: 8px; border-left: 3px solid #4caf50; }
.feature h4 { color: #4caf50; margin-bottom: 0.5rem; font-size: 0.95rem; }
.feature p { color: #666; font-size: 0.85rem; margin: 0; }
.info { background: #f5f9f5; padding: 1rem; border-radius: 8px; margin-top: 1rem; }
.info p { color: #555; margin: 0.25rem 0; font-size: 0.9rem; }
.info code { background: #e8f5e9; color: #4caf50; padding: 0.2rem 0.5rem; border-radius: 4px; }
</style>

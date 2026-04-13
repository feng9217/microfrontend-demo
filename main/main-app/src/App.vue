<template>
  <div class="main-app">
    <header class="header">
      <div class="logo">
        <span class="badge">Monorepo</span>
        <h1>微前端学习平台</h1>
      </div>
      <nav class="nav">
        <router-link to="/home">首页</router-link>
        <router-link to="/about">关于</router-link>
      </nav>
    </header>

    <main class="main-content">
      <router-view />

      <div class="microapp-section">
        <h2>子应用展示区</h2>

        <div class="app-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            :class="{ active: activeTab === tab.id }"
            @click="activeTab = tab.id"
          >
            {{ tab.name }}
          </button>
        </div>

        <!-- 【关键】子应用挂载容器 -->
        <div class="subapp-wrapper">
          <div v-show="activeTab === 'vue'" id="vue-container" class="subapp-container"></div>
        </div>

        <div class="app-info">
          <pre>{{ currentAppInfo }}</pre>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const activeTab = ref('vue')

const tabs = [
  { id: 'vue', name: 'Vue 子应用', port: 5001 }
]

const currentAppInfo = computed(() => {
  const app = tabs.find(t => t.id === activeTab.value)
  return app ? JSON.stringify({
    当前应用: app.name,
    端口: app.port,
    说明: '使用 pnpm workspaces 管理的子项目'
  }, null, 2) : '{}'
})
</script>

<style scoped>
.main-app { min-height: 100vh; background: #f5f5f5; }

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1.5rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo { display: flex; align-items: center; gap: 1rem; }
.logo h1 { margin: 0; font-size: 1.5rem; }

.badge {
  background: rgba(255,255,255,0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.85rem;
}

.nav { display: flex; gap: 0.5rem; }
.nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: background 0.2s;
}
.nav a:hover, .nav a.router-link-active { background: rgba(255,255,255,0.2); }

.main-content { padding: 2rem; }

.microapp-section {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-top: 2rem;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}

.microapp-section h2 { margin-bottom: 1rem; color: #333; }

.app-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; }
.app-tabs button {
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 6px;
  background: #f0f0f0;
  color: #666;
  cursor: pointer;
  font-weight: 500;
}
.app-tabs button:hover { background: #e0e0e0; }
.app-tabs button.active { background: #667eea; color: white; }

.subapp-wrapper { min-height: 400px; }
.subapp-container {
  min-height: 400px;
  border: 2px dashed #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  background: #fafafa;
}

.app-info { margin-top: 1rem; padding: 1rem; background: #1e1e1e; border-radius: 8px; }
.app-info pre { color: #d4d4d4; margin: 0; font-size: 0.85rem; }
</style>

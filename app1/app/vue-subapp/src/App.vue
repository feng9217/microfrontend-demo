<template>
  <div class="subapp">
    <div class="header">
      <span class="badge">Vue 子应用</span>
      <h2>Vue 3 + Qiankun</h2>
    </div>
    <nav class="nav">
      <router-link to="/home">首页</router-link>
    </nav>
    <div class="content">
      <router-view />
    </div>
    <div class="footer">
      <p>来自主应用: {{ mainMessage || '暂无消息' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'

const mainMessage = ref('')

onMounted(() => {
  window.addEventListener('message', (event) => {
    if (event.data?.from === 'main-app') {
      mainMessage.value = event.data.content
    }
  })

  setTimeout(() => {
    window.parent.postMessage({
      from: 'vue-subapp',
      content: 'Vue 子应用已就绪！'
    }, '*')
  }, 1000)
})
</script>

<style scoped>
.subapp { background: white; border-radius: 12px; padding: 1.5rem; box-shadow: 0 4px 12px rgba(76, 175, 80, 0.15); }
.header { text-align: center; padding-bottom: 1rem; border-bottom: 3px solid #4caf50; }
.badge { background: #e8f5e9; color: #4caf50; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500; }
.header h2 { color: #4caf50; margin: 0.5rem 0 0; }
.nav { display: flex; gap: 1rem; padding: 0.75rem; background: #f5f9f5; border-radius: 8px; margin: 1rem 0; }
.nav a { color: #4caf50; text-decoration: none; padding: 0.5rem 1rem; border-radius: 6px; }
.nav a:hover, .nav a.router-link-active { background: #4caf50; color: white; }
.content { min-height: 200px; padding: 1rem; background: #fafafa; border-radius: 8px; margin-bottom: 1rem; }
.footer { padding: 0.75rem; background: #e8f5e9; border-radius: 6px; text-align: center; color: #4caf50; font-size: 0.9rem; }
</style>

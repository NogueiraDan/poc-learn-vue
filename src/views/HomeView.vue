<template>
  <div class="poc-home">
    <header class="header">
      <h1>🚀 POC Vue 3 - Conceitos Essenciais</h1>
      <p>Uma POC completa para aprender Vue 3 vindo do React</p>

      <nav class="main-nav">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          @click="activeTab = tab.id"
          :class="{ active: activeTab === tab.id }"
          class="nav-button"
        >
          {{ tab.icon }} {{ tab.label }}
        </button>

        <!-- Link para Vue Router Demo -->
        <RouterLink to="/routing" class="nav-button router-link"> 🧭 Vue Router </RouterLink>

        <!-- Link para Pinia Demo -->
        <RouterLink to="/pinia" class="nav-button pinia-link"> 🗃️ Pinia Store </RouterLink>

        <!-- Link para Composables Demo -->
        <RouterLink to="/composables" class="nav-button composables-link">
          🔧 Composables
        </RouterLink>

        <!-- Link para Forms Demo -->
        <!-- Link para Forms Demo -->
        <RouterLink to="/forms" class="nav-button forms-link"> 📝 Forms </RouterLink>

        <!-- Link para Communication Demo -->
        <RouterLink to="/communication" class="nav-button communication-link">
          🔗 Comunicação
        </RouterLink>

        <!-- Link para Performance Demo -->
        <RouterLink to="/performance" class="nav-button performance-link">
          🚀 Performance
        </RouterLink>
      </nav>
    </header>

    <main class="main-content">
      <!-- Componente de Reatividade -->
      <section v-show="activeTab === 'reactivity'" class="demo-section">
        <ReactivityDemo />
      </section>

      <!-- Componente de Comunicação Pai-Filho -->
      <section v-show="activeTab === 'communication'" class="demo-section">
        <ParentChildDemo />
      </section>

      <!-- Componente de Lifecycle -->
      <section v-show="activeTab === 'lifecycle'" class="demo-section">
        <LifecycleDemo />
      </section>

      <!-- Componente de Diretivas -->
      <section v-show="activeTab === 'directives'" class="demo-section">
        <DirectivesDemo />
      </section>

      <!-- Resumo de Conceitos -->
      <section v-show="activeTab === 'summary'" class="demo-section">
        <ConceptsSummary />
      </section>
    </main>

    <!-- Debug Panel -->
    <aside class="debug-panel" v-if="showDebugPanel">
      <h3>🐛 Debug Panel</h3>
      <div class="debug-info">
        <p><strong>Tab ativo:</strong> {{ activeTab }}</p>
        <p><strong>Timestamp:</strong> {{ currentTime }}</p>
        <p><strong>Renderizações:</strong> {{ renderCount }}</p>
      </div>
      <button @click="showDebugPanel = false">Fechar</button>
    </aside>

    <!-- Floating Debug Button -->
    <button
      v-show="!showDebugPanel"
      @click="showDebugPanel = true"
      class="debug-toggle"
      title="Abrir Debug Panel"
    >
      🐛
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUpdated } from 'vue'
import { RouterLink } from 'vue-router'
import ReactivityDemo from '../components/ReactivityDemo.vue'
import ParentChildDemo from '../components/ParentChildDemo.vue'
import LifecycleDemo from '../components/LifecycleDemo.vue'
import DirectivesDemo from '../components/DirectivesDemo.vue'
import ConceptsSummary from '@/components/ConceptsSummary.vue'

// Estado da aplicação
const activeTab = ref('reactivity')
const showDebugPanel = ref(false)
const renderCount = ref(0)

// Configuração das tabs
const tabs = [
  { id: 'reactivity', label: 'Reatividade', icon: '⚡' },
  { id: 'communication', label: 'Comunicação', icon: '💬' },
  { id: 'lifecycle', label: 'Lifecycle', icon: '🔄' },
  { id: 'directives', label: 'Diretivas', icon: '🎯' },
  { id: 'summary', label: 'Resumo', icon: '📚' },
]

// Computed para tempo atual
const currentTime = computed(() => {
  return new Date().toLocaleTimeString()
})

// Lifecycle hooks
onMounted(() => {
  console.log('🎉 POC Vue montada com sucesso!')

  // Auto-atualizar o tempo no debug panel
  setInterval(() => {
    if (showDebugPanel.value) {
      // Forçar re-render do computed time
      renderCount.value = renderCount.value
    }
  }, 1000)
})

onUpdated(() => {
  renderCount.value++
})
</script>

<style scoped>
.poc-home {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #333;
}

.header {
  background: rgba(255, 255, 255, 0.95);
  padding: 2rem;
  text-align: center;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header h1 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
  font-size: 2.5rem;
}

.header p {
  margin: 0 0 2rem 0;
  color: #666;
  font-size: 1.2rem;
}

.main-nav {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.nav-button {
  background: #42b883;
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-button:hover {
  background: #369870;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.nav-button.active {
  background: #2c3e50;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.nav-button.router-link {
  background: #ff9800;
  text-decoration: none;
  display: inline-block;
}

.nav-button.router-link:hover {
  background: #f57c00;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.nav-button.pinia-link {
  background: #9c27b0;
  text-decoration: none;
  display: inline-block;
}

.nav-button.composables-link {
  background: #e91e63;
  text-decoration: none;
  display: inline-block;
}

.nav-button.composables-link:hover {
  background: #c2185b;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.nav-button.forms-link {
  background: #8bc34a;
  text-decoration: none;
  display: inline-block;
}

.nav-button.forms-link:hover {
  background: #689f38;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.nav-button.communication-link {
  background: #ff5722;
  text-decoration: none;
  display: inline-block;
}

.nav-button.communication-link:hover {
  background: #e64a19;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.nav-button.performance-link {
  background: #9c27b0;
  text-decoration: none;
  display: inline-block;
}

.nav-button.performance-link:hover {
  background: #7b1fa2;
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.main-content {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.demo-section {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.debug-panel {
  position: fixed;
  top: 20px;
  right: 20px;
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 1rem;
  border-radius: 8px;
  z-index: 1000;
  min-width: 250px;
}

.debug-panel h3 {
  margin: 0 0 1rem 0;
}

.debug-info p {
  margin: 0.5rem 0;
  font-family: monospace;
}

.debug-toggle {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #ff9800;
  color: white;
  border: none;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  font-size: 1.5rem;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
  z-index: 999;
}

.debug-toggle:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
}

/* Responsive design */
@media (max-width: 768px) {
  .header {
    padding: 1rem;
  }

  .header h1 {
    font-size: 2rem;
  }

  .main-nav {
    gap: 0.5rem;
  }

  .nav-button {
    padding: 0.75rem 1rem;
    font-size: 0.9rem;
  }

  .main-content {
    padding: 1rem;
  }

  .debug-panel {
    position: relative;
    top: auto;
    right: auto;
    margin: 1rem;
  }
}
</style>

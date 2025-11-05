<!--
  Componente que demonstra lazy loading usando defineAsyncComponent
  Equivalente ao React.lazy + Suspense
-->
<template>
  <div class="lazy-component-demo">
    <h3>🔄 Componente Lazy com defineAsyncComponent</h3>

    <div class="controls">
      <button @click="showComponent = !showComponent" class="toggle-btn">
        {{ showComponent ? 'Ocultar' : 'Carregar' }} Componente
      </button>

      <div v-if="showComponent" class="loading-states">
        <div class="loading-indicator">
          <div v-if="isLoading" class="spinner">Carregando componente...</div>
          <div v-if="hasError" class="error">
            ❌ Erro ao carregar: {{ errorMessage }}
            <button @click="retry" class="retry-btn">Tentar novamente</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Suspense para componente lazy -->
    <Suspense v-if="showComponent">
      <template #default>
        <LazyExpensiveComponent :data="expensiveData" @heavy-operation="handleHeavyOperation" />
      </template>

      <template #fallback>
        <div class="fallback-loader">
          <div class="spinner-large"></div>
          <p>Carregando componente pesado...</p>
        </div>
      </template>
    </Suspense>
  </div>
</template>

<script setup lang="ts">
import { ref, defineAsyncComponent, computed } from 'vue'
import { usePerformanceMonitor } from '@/composables/usePerformance'

const { measure } = usePerformanceMonitor()

const showComponent = ref(false)
const isLoading = ref(false)
const hasError = ref(false)
const errorMessage = ref('')

// Simular dados pesados
const expensiveData = computed(() =>
  measure('expensive-data-generation', () => {
    return Array.from({ length: 1000 }, (_, i) => ({
      id: i,
      name: `Item ${i}`,
      value: Math.random() * 1000,
      category: `Category ${i % 10}`,
      timestamp: new Date().toISOString(),
    }))
  }),
)

// Componente lazy com error handling
const LazyExpensiveComponent = defineAsyncComponent({
  loader: () => {
    isLoading.value = true
    hasError.value = false

    return new Promise((resolve, reject) => {
      // Simular delay de carregamento
      setTimeout(() => {
        // Simular chance de erro (20%)
        if (Math.random() < 0.2) {
          isLoading.value = false
          hasError.value = true
          errorMessage.value = 'Falha na rede ao carregar componente'
          reject(new Error('Network error'))
          return
        }

        isLoading.value = false

        // Importar componente dinamicamente
        import('@/components/ExpensiveComponent.vue')
          .then((module) => {
            resolve(module.default || module)
          })
          .catch((error) => {
            hasError.value = true
            errorMessage.value = error.message
            reject(error)
          })
      }, 1500) // 1.5s delay para simular carregamento
    })
  },

  loadingComponent: {
    template: `
      <div class="component-loading">
        <div class="spinner"></div>
        <p>Baixando componente...</p>
      </div>
    `,
  },

  errorComponent: {
    template: `
      <div class="component-error">
        <h4>❌ Falha ao carregar componente</h4>
        <p>Houve um problema ao carregar este módulo.</p>
        <button @click="$emit('retry')">Tentar novamente</button>
      </div>
    `,
    emits: ['retry'],
  },

  delay: 200, // Delay antes de mostrar loading
  timeout: 10000, // Timeout em 10s
  suspensible: true,
})

const handleHeavyOperation = (result: unknown) => {
  console.log('Operação pesada concluída:', result)
}

const retry = () => {
  hasError.value = false
  showComponent.value = false
  setTimeout(() => {
    showComponent.value = true
  }, 100)
}
</script>

<style scoped>
.lazy-component-demo {
  padding: 20px;
  border: 2px dashed #42b883;
  border-radius: 8px;
  margin: 20px 0;
}

.controls {
  margin-bottom: 20px;
  display: flex;
  gap: 20px;
  align-items: center;
}

.toggle-btn {
  padding: 10px 20px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}

.toggle-btn:hover {
  background: #369870;
}

.loading-states {
  display: flex;
  align-items: center;
  gap: 10px;
}

.loading-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
}

.spinner {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #42b883;
  font-size: 14px;
}

.spinner::before {
  content: '';
  width: 16px;
  height: 16px;
  border: 2px solid #f3f3f3;
  border-top: 2px solid #42b883;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.spinner-large {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #42b883;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.fallback-loader {
  text-align: center;
  padding: 40px;
  color: #666;
}

.fallback-loader p {
  margin-top: 15px;
  font-style: italic;
}

.error {
  color: #e74c3c;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.retry-btn {
  padding: 4px 8px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.retry-btn:hover {
  background: #c0392b;
}

.component-loading,
.component-error {
  padding: 30px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
}

.component-error {
  border-color: #e74c3c;
  background: #fdf2f2;
  color: #e74c3c;
}

.component-error button {
  margin-top: 10px;
  padding: 8px 16px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>

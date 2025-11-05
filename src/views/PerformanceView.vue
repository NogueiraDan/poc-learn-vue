<!--
  View principal para demonstrar Performance e Otimizações no Vue 3
  Equivalentes aos patterns de otimização do React (memo, useMemo, useCallback, etc.)
-->
<template>
  <div class="performance-view">
    <header class="view-header">
      <h1>🚀 Performance e Otimizações</h1>
      <p class="view-description">
        Técnicas avançadas de otimização para aplicações Vue 3 escaláveis e performáticas.
        Equivalentes aos patterns React como useMemo, useCallback, React.memo, etc.
      </p>
    </header>

    <div class="performance-sections">
      <!-- Seção 1: Reatividade Otimizada -->
      <section class="performance-section">
        <h2>🔄 Reatividade Otimizada (computed vs methods)</h2>
        <div class="react-comparison">
          <strong>🔵 React:</strong> useMemo para valores derivados custosos<br />
          <strong>🟢 Vue:</strong> computed com cache automático
        </div>

        <div class="demo-container">
          <div class="controls">
            <label>
              Número de itens:
              <input
                v-model.number="itemCount"
                type="range"
                min="100"
                max="10000"
                step="100"
                class="range-input"
              />
              <span class="value-display">{{ itemCount }}</span>
            </label>

            <button @click="triggerRecompute" class="recompute-btn">Forçar Recomputação</button>
          </div>

          <div class="performance-metrics">
            <div class="metric-card">
              <h4>⚡ Computed (Cached)</h4>
              <p>Tempo: {{ computedTime }}ms</p>
              <p>Chamadas: {{ computedCalls }}</p>
              <div class="result">Resultado: {{ expensiveComputed }}</div>
            </div>

            <div class="metric-card">
              <h4>🐌 Method (Sem Cache)</h4>
              <p>Tempo: {{ methodTime }}ms</p>
              <p>Chamadas: {{ methodCalls }}</p>
              <div class="result">Resultado: {{ expensiveMethod() }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Seção 2: Debounce e Throttle -->
      <section class="performance-section">
        <h2>⏱️ Debounce e Throttle</h2>
        <div class="react-comparison">
          <strong>🔵 React:</strong> useDebounce, useThrottle hooks<br />
          <strong>🟢 Vue:</strong> composables useDebounce, useThrottle
        </div>

        <div class="demo-container">
          <div class="debounce-demo">
            <h4>🔍 Busca com Debounce</h4>
            <input v-model="searchTerm" placeholder="Digite para buscar..." class="search-input" />
            <div class="search-results">
              <div>Termo atual: "{{ searchTerm }}"</div>
              <div>Termo debounced: "{{ debouncedSearchTerm }}"</div>
              <div>Resultados: {{ searchResults.length }} encontrados</div>
              <div class="search-calls">Chamadas de API: {{ searchApiCalls }}</div>
            </div>
          </div>

          <div class="throttle-demo">
            <h4>🖱️ Scroll com Throttle</h4>
            <div ref="scrollContainer" class="scroll-container" @scroll="handleScroll">
              <div class="scroll-content">
                <div v-for="i in 50" :key="i" class="scroll-item">
                  Item {{ i }} - Scroll para testar throttle
                </div>
              </div>
            </div>
            <div class="scroll-info">
              <div>Scroll atual: {{ scrollPosition }}px</div>
              <div>Eventos capturados: {{ scrollEvents }}</div>
              <div>Throttle ratio: {{ throttleRatio }}%</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Seção 3: Virtual Scrolling -->
      <section class="performance-section">
        <h2>📜 Virtual Scrolling</h2>
        <div class="react-comparison">
          <strong>🔵 React:</strong> react-window, react-virtualized<br />
          <strong>🟢 Vue:</strong> composable customizado useVirtualScroll
        </div>

        <div class="demo-container">
          <div class="virtual-scroll-controls">
            <label>
              Número de itens:
              <input
                v-model.number="virtualListSize"
                type="range"
                min="1000"
                max="100000"
                step="1000"
              />
              <span class="value-display">{{ virtualListSize.toLocaleString() }}</span>
            </label>

            <button @click="generateVirtualData" class="generate-btn">Gerar Nova Lista</button>
          </div>

          <VirtualScrollList
            :items="virtualData"
            :item-height="50"
            :container-height="300"
            :show-debug-info="true"
            ref="virtualScrollRef"
          >
            <template #default="{ item, index }">
              <div class="virtual-item">
                <span class="item-index">#{{ index + 1 }}</span>
                <span class="item-name">{{ (item as VirtualItem).name }}</span>
                <span class="item-value">{{ (item as VirtualItem).value }}</span>
                <span class="item-status" :class="(item as VirtualItem).status">
                  {{ (item as VirtualItem).status }}
                </span>
              </div>
            </template>
          </VirtualScrollList>

          <div class="virtual-actions">
            <button @click="scrollToTop">⬆️ Topo</button>
            <button @click="scrollToMiddle">⏸️ Meio</button>
            <button @click="scrollToBottom">⬇️ Fim</button>
            <button @click="scrollToRandom">🎲 Aleatório</button>
          </div>
        </div>
      </section>

      <!-- Seção 4: Lazy Loading -->
      <section class="performance-section">
        <h2>🖼️ Lazy Loading</h2>
        <div class="react-comparison">
          <strong>🔵 React:</strong> React.lazy + Suspense, Intersection Observer<br />
          <strong>🟢 Vue:</strong> defineAsyncComponent + Suspense, useIntersectionObserver
        </div>

        <div class="demo-container">
          <div class="lazy-images">
            <h4>🌅 Imagens Lazy</h4>
            <div class="image-grid">
              <LazyImage
                v-for="image in lazyImages"
                :key="image.id"
                :src="image.url"
                :alt="image.alt"
                :placeholder="image.placeholder"
                class="grid-image"
              />
            </div>
          </div>

          <LazyComponentDemo />
        </div>
      </section>

      <!-- Seção 5: Memoização e Cache -->
      <section class="performance-section">
        <h2>💾 Memoização e Cache</h2>
        <div class="react-comparison">
          <strong>🔵 React:</strong> useMemo, useCallback, React.memo<br />
          <strong>🟢 Vue:</strong> computed, useMemo customizado, shallowRef
        </div>

        <div class="demo-container">
          <div class="memoization-demo">
            <h4>🧠 Cache de Cálculos Pesados</h4>
            <div class="cache-controls">
              <input
                v-model.number="fibonacciInput"
                type="number"
                min="1"
                max="50"
                placeholder="Número para Fibonacci"
                class="number-input"
              />
              <button @click="calculateFibonacci" class="calc-btn">Calcular</button>
              <button @click="clearMemoCache" class="clear-btn">Limpar Cache</button>
            </div>

            <div class="cache-stats">
              <div class="stat"><strong>Resultado:</strong> {{ fibonacciResult }}</div>
              <div class="stat"><strong>Tempo:</strong> {{ fibonacciTime }}ms</div>
              <div class="stat"><strong>Cache hits:</strong> {{ cacheHits }}</div>
              <div class="stat"><strong>Cache size:</strong> {{ cacheSize }}</div>
            </div>
          </div>

          <div class="shallow-ref-demo">
            <h4>🔀 Shallow Reference Optimization</h4>
            <div class="shallow-controls">
              <input v-model="shallowState.name" placeholder="Nome" class="input-field" />
              <input
                v-model.number="shallowState.age"
                type="number"
                placeholder="Idade"
                class="input-field"
              />
              <input v-model="shallowState.city" placeholder="Cidade" class="input-field" />
            </div>

            <div class="shallow-info">
              <div>Renderizações: {{ shallowRenders }}</div>
              <div>Estado: {{ JSON.stringify(shallowState) }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- Seção 6: Performance Monitoring -->
      <section class="performance-section">
        <h2>📊 Performance Monitoring</h2>
        <div class="react-comparison">
          <strong>🔵 React:</strong> React DevTools Profiler, web-vitals<br />
          <strong>🟢 Vue:</strong> Vue DevTools Performance, composable customizado
        </div>

        <div class="demo-container">
          <div class="performance-monitor">
            <div class="monitor-controls">
              <button @click="runPerformanceTest" class="test-btn">🏃‍♂️ Executar Teste</button>
              <button @click="clearPerformanceData" class="clear-btn">🗑️ Limpar Dados</button>
            </div>

            <div class="performance-stats" v-if="performanceStats.length > 0">
              <h4>📈 Estatísticas de Performance</h4>
              <div class="stats-grid">
                <div v-for="stat in performanceStats" :key="stat.name" class="stat-card">
                  <h5>{{ stat.name }}</h5>
                  <div class="stat-values">
                    <div>Execuções: {{ stat.count }}</div>
                    <div>Média: {{ stat.average.toFixed(2) }}ms</div>
                    <div>Min: {{ stat.min.toFixed(2) }}ms</div>
                    <div>Max: {{ stat.max.toFixed(2) }}ms</div>
                    <div>Total: {{ stat.total.toFixed(2) }}ms</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Dicas e Best Practices -->
      <section class="performance-section">
        <h2>💡 Dicas e Best Practices</h2>

        <div class="tips-grid">
          <div class="tip-card">
            <h4>🔄 Reatividade</h4>
            <ul>
              <li>Use <code>computed</code> para valores derivados</li>
              <li>Prefira <code>shallowRef</code> para objetos grandes</li>
              <li>Use <code>markRaw</code> para dados não-reativos</li>
              <li>Evite reatividade desnecessária com <code>readonly</code></li>
            </ul>
          </div>

          <div class="tip-card">
            <h4>🧱 Componentes</h4>
            <ul>
              <li>Use <code>defineAsyncComponent</code> para lazy loading</li>
              <li>Implemente <code>v-memo</code> para listas grandes</li>
              <li>Use <code>KeepAlive</code> para cache de componentes</li>
              <li>Prefira <code>&lt;script setup&gt;</code> para melhor tree-shaking</li>
            </ul>
          </div>

          <div class="tip-card">
            <h4>🛠️ Build e Bundle</h4>
            <ul>
              <li>Configure code splitting no Vite</li>
              <li>Use dynamic imports para chunks</li>
              <li>Otimize dependências com <code>optimizeDeps</code></li>
              <li>Habilite compression (gzip/brotli)</li>
            </ul>
          </div>

          <div class="tip-card">
            <h4>🏃‍♂️ Runtime Performance</h4>
            <ul>
              <li>Use debounce/throttle para eventos frequentes</li>
              <li>Implemente virtual scrolling para listas grandes</li>
              <li>Use <code>v-show</code> vs <code>v-if</code> apropriadamente</li>
              <li>Monitore performance com Vue DevTools</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import {
  useDebounce,
  usePerformanceMonitor,
  useMemo,
  useShallowRef,
} from '@/composables/usePerformance'
import VirtualScrollList from '@/components/VirtualScrollList.vue'
import LazyImage from '@/components/LazyImage.vue'
import LazyComponentDemo from '@/components/LazyComponentDemo.vue'

interface VirtualItem {
  id: number
  name: string
  value: number
  status: 'active' | 'inactive' | 'pending'
}

// Performance Monitor
const { measure, measureAsync, getStats, clearMeasurements } = usePerformanceMonitor()

// Seção 1: Computed vs Methods
const itemCount = ref(1000)
const computedCalls = ref(0)
const methodCalls = ref(0)
const computedTime = ref(0)
const methodTime = ref(0)
const recomputeTrigger = ref(0)

const expensiveComputed = computed(() => {
  const start = performance.now()
  computedCalls.value++

  // Simulação de cálculo pesado
  let result = 0
  for (let i = 0; i < itemCount.value * recomputeTrigger.value; i++) {
    result += Math.sqrt(i)
  }

  computedTime.value = performance.now() - start
  return Math.round(result)
})

const expensiveMethod = () => {
  const start = performance.now()
  methodCalls.value++

  // Mesmo cálculo, mas sem cache
  let result = 0
  for (let i = 0; i < itemCount.value; i++) {
    result += Math.sqrt(i)
  }

  methodTime.value = performance.now() - start
  return Math.round(result)
}

const triggerRecompute = () => {
  recomputeTrigger.value++
}

// Seção 2: Debounce e Throttle
const searchTerm = ref('')
const searchApiCalls = ref(0)
const scrollPosition = ref(0)
const scrollEvents = ref(0)
const scrollContainer = ref<HTMLElement | null>(null)

const debouncedSearchTerm = useDebounce(searchTerm, 500)

const searchResults = computed(() => {
  if (!debouncedSearchTerm.value) return []

  // Simular chamada de API
  searchApiCalls.value++

  // Dados mockados
  const mockData = Array.from({ length: 100 }, (_, i) => ({
    id: i,
    title: `Item ${i}`,
    description: `Descrição do item ${i}`,
  }))

  return mockData.filter((item) =>
    item.title.toLowerCase().includes(debouncedSearchTerm.value.toLowerCase()),
  )
})

let lastScrollTime = 0
const handleScroll = (event: Event) => {
  const now = Date.now()
  scrollEvents.value++

  if (now - lastScrollTime > 50) {
    // Throttle de 50ms
    const target = event.target as HTMLElement
    scrollPosition.value = target.scrollTop
    lastScrollTime = now
  }
}

const throttleRatio = computed(() => {
  if (scrollEvents.value === 0) return 0
  const throttledEvents = Math.ceil(scrollEvents.value / 3) // Estimativa
  return Math.round((throttledEvents / scrollEvents.value) * 100)
})

// Seção 3: Virtual Scrolling
const virtualListSize = ref(10000)
const virtualData = ref<VirtualItem[]>([])
const virtualScrollRef = ref()

const generateVirtualData = () => {
  virtualData.value = measure('virtual-data-generation', () => {
    return Array.from({ length: virtualListSize.value }, (_, i) => ({
      id: i,
      name: `Item Virtual ${i + 1}`,
      value: Math.round(Math.random() * 1000),
      status: ['active', 'inactive', 'pending'][Math.floor(Math.random() * 3)] as
        | 'active'
        | 'inactive'
        | 'pending',
    }))
  })
}

const scrollToTop = () => virtualScrollRef.value?.scrollToTop()
const scrollToBottom = () => virtualScrollRef.value?.scrollToBottom()
const scrollToMiddle = () => {
  const middleIndex = Math.floor(virtualListSize.value / 2)
  virtualScrollRef.value?.scrollToIndex(middleIndex)
}
const scrollToRandom = () => {
  const randomIndex = Math.floor(Math.random() * virtualListSize.value)
  virtualScrollRef.value?.scrollToIndex(randomIndex)
}

// Seção 4: Lazy Images
const lazyImages = [
  {
    id: 1,
    url: 'https://picsum.photos/300/200?random=1',
    alt: 'Imagem lazy 1',
    placeholder: '🖼️ Carregando imagem 1...',
  },
  {
    id: 2,
    url: 'https://picsum.photos/300/200?random=2',
    alt: 'Imagem lazy 2',
    placeholder: '🖼️ Carregando imagem 2...',
  },
  {
    id: 3,
    url: 'https://picsum.photos/300/200?random=3',
    alt: 'Imagem lazy 3',
    placeholder: '🖼️ Carregando imagem 3...',
  },
  {
    id: 4,
    url: 'https://picsum.photos/300/200?random=4',
    alt: 'Imagem lazy 4',
    placeholder: '🖼️ Carregando imagem 4...',
  },
]

// Seção 5: Memoização
const fibonacciInput = ref(10)
const fibonacciResult = ref(0)
const fibonacciTime = ref(0)
const cacheHits = ref(0)
const cacheSize = ref(0)

const {
  memoizedFn: memoizedFibonacci,
  clearCache,
  getCacheSize,
  hasCached,
} = useMemo((n: number): number => {
  if (n <= 1) return n
  return memoizedFibonacci(n - 1) + memoizedFibonacci(n - 2)
})

const calculateFibonacci = async () => {
  const wasCached = hasCached(fibonacciInput.value)
  if (wasCached) cacheHits.value++

  const start = performance.now()
  await measureAsync('fibonacci-calculation', async () => {
    fibonacciResult.value = memoizedFibonacci(fibonacciInput.value)
  })
  fibonacciTime.value = performance.now() - start

  cacheSize.value = getCacheSize()
}

const clearMemoCache = () => {
  clearCache()
  cacheSize.value = 0
  cacheHits.value = 0
}

// Shallow Reference Demo
const { state: shallowState, update: updateShallowState } = useShallowRef({
  name: 'João',
  age: 30,
  city: 'São Paulo',
})

const shallowRenders = ref(0)

watch(
  shallowState,
  () => {
    shallowRenders.value++
  },
  { deep: true },
)

// Seção 6: Performance Monitoring
const performanceStats = computed(() => getStats())

const runPerformanceTest = async () => {
  // Teste 1: DOM manipulation
  await measureAsync('dom-manipulation', async () => {
    await new Promise((resolve) => setTimeout(resolve, 100))
  })

  // Teste 2: Data processing
  measure('data-processing', () => {
    const data = Array.from({ length: 10000 }, (_, i) => i * 2)
    return data.reduce((sum, num) => sum + num, 0)
  })

  // Teste 3: API simulation
  await measureAsync('api-call-simulation', async () => {
    await new Promise((resolve) => setTimeout(resolve, 200))
  })
}

const clearPerformanceData = () => {
  clearMeasurements()
  computedCalls.value = 0
  methodCalls.value = 0
  searchApiCalls.value = 0
  scrollEvents.value = 0
}

// Inicialização
onMounted(() => {
  generateVirtualData()
})
</script>

<style scoped>
.performance-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.view-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 30px;
  background: linear-gradient(135deg, #42b883 0%, #369870 100%);
  color: white;
  border-radius: 12px;
}

.view-header h1 {
  margin: 0 0 10px 0;
  font-size: 2.5em;
}

.view-description {
  margin: 0;
  font-size: 1.1em;
  opacity: 0.9;
  line-height: 1.6;
}

.performance-sections {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.performance-section {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.performance-section h2 {
  margin: 0;
  padding: 20px 30px;
  background: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  color: #495057;
  font-size: 1.4em;
}

.react-comparison {
  padding: 15px 30px;
  background: #fff3cd;
  border-bottom: 1px solid #ffeaa7;
  font-size: 14px;
  line-height: 1.5;
}

.demo-container {
  padding: 30px;
}

.controls {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 25px;
  flex-wrap: wrap;
}

.controls label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 500;
}

.range-input {
  width: 200px;
}

.value-display {
  min-width: 60px;
  font-family: monospace;
  font-weight: bold;
  color: #42b883;
}

.recompute-btn,
.generate-btn,
.calc-btn,
.test-btn {
  padding: 8px 16px;
  background: #42b883;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}

.recompute-btn:hover,
.generate-btn:hover,
.calc-btn:hover,
.test-btn:hover {
  background: #369870;
}

.clear-btn {
  padding: 8px 16px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}

.clear-btn:hover {
  background: #c0392b;
}

.performance-metrics {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.metric-card,
.stat-card {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.metric-card h4,
.stat-card h5 {
  margin: 0 0 15px 0;
  color: #495057;
}

.metric-card p {
  margin: 5px 0;
  font-family: monospace;
}

.result {
  margin-top: 10px;
  padding: 10px;
  background: white;
  border-radius: 4px;
  font-family: monospace;
  font-weight: bold;
  color: #42b883;
}

.debounce-demo,
.throttle-demo {
  margin-bottom: 30px;
}

.debounce-demo h4,
.throttle-demo h4 {
  margin-bottom: 15px;
  color: #495057;
}

.search-input,
.number-input,
.input-field {
  width: 100%;
  max-width: 300px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.search-results,
.scroll-info,
.cache-stats,
.shallow-info {
  margin-top: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 6px;
  font-family: monospace;
  font-size: 14px;
}

.search-results div,
.scroll-info div,
.cache-stats .stat,
.shallow-info div {
  margin-bottom: 5px;
}

.search-calls {
  color: #e74c3c;
  font-weight: bold;
}

.scroll-container {
  height: 200px;
  overflow-y: auto;
  border: 1px solid #ddd;
  border-radius: 6px;
  margin-bottom: 10px;
}

.scroll-content {
  padding: 20px;
}

.scroll-item {
  padding: 10px;
  border-bottom: 1px solid #eee;
}

.virtual-scroll-controls {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.virtual-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
  flex-wrap: wrap;
}

.virtual-actions button {
  padding: 8px 12px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.virtual-actions button:hover {
  background: #2980b9;
}

.virtual-item {
  display: grid;
  grid-template-columns: 80px 1fr 100px 100px;
  gap: 15px;
  align-items: center;
  padding: 0 15px;
  height: 100%;
}

.item-index {
  font-family: monospace;
  color: #6c757d;
  font-size: 12px;
}

.item-name {
  font-weight: 500;
}

.item-value {
  font-family: monospace;
  color: #42b883;
  text-align: right;
}

.item-status {
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 11px;
  text-align: center;
  text-transform: uppercase;
  font-weight: bold;
}

.item-status.active {
  background: #d4edda;
  color: #155724;
}

.item-status.inactive {
  background: #f8d7da;
  color: #721c24;
}

.item-status.pending {
  background: #fff3cd;
  color: #856404;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.grid-image {
  height: 200px;
}

.cache-controls,
.shallow-controls {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.cache-controls .number-input {
  max-width: 150px;
}

.monitor-controls {
  display: flex;
  gap: 15px;
  margin-bottom: 25px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;
  margin-top: 15px;
}

.stat-values div {
  margin-bottom: 5px;
  font-size: 13px;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
  padding: 30px;
}

.tip-card {
  padding: 20px;
  background: white;
  border-radius: 8px;
  border-left: 4px solid #42b883;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.tip-card h4 {
  margin: 0 0 15px 0;
  color: #42b883;
}

.tip-card ul {
  margin: 0;
  padding-left: 20px;
}

.tip-card li {
  margin-bottom: 8px;
  line-height: 1.5;
}

.tip-card code {
  background: #f1f3f4;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  color: #c7254e;
}

@media (max-width: 768px) {
  .performance-view {
    padding: 10px;
  }

  .view-header {
    padding: 20px;
  }

  .view-header h1 {
    font-size: 2em;
  }

  .demo-container {
    padding: 20px;
  }

  .performance-metrics {
    grid-template-columns: 1fr;
  }

  .virtual-item {
    grid-template-columns: 60px 1fr 80px 80px;
    gap: 10px;
  }

  .tips-grid {
    grid-template-columns: 1fr;
    padding: 20px;
  }
}
</style>

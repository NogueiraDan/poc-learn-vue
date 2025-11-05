<template>
  <div class="lazy-component">
    <h2>⚡ Componente Lazy Loading</h2>
    <p>Este componente foi carregado de forma assíncrona (lazy loading)</p>

    <div class="info-section">
      <h3>💡 O que é Lazy Loading?</h3>
      <p>
        Lazy loading é uma técnica de otimização onde o código do componente é carregado apenas
        quando necessário, reduzindo o tamanho inicial do bundle.
      </p>
    </div>

    <div class="demo-section">
      <h3>🔄 Loading Demo</h3>
      <p>Tempo de carregamento simulado: {{ loadTime }}ms</p>
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
      </div>
      <p>Status: {{ loadStatus }}</p>
    </div>

    <div class="code-examples">
      <h3>📝 Como Implementar</h3>

      <div class="example-card">
        <h4>1. Lazy Route Component</h4>
        <pre><code>// router/index.ts
{
  path: '/lazy',
  component: () => import('../views/LazyComponent.vue')
}</code></pre>
      </div>

      <div class="example-card">
        <h4>2. defineAsyncComponent</h4>
        <pre><code>// No componente pai
import { defineAsyncComponent } from 'vue'

const AsyncComponent = defineAsyncComponent(() => 
  import('./MyComponent.vue')
)</code></pre>
      </div>

      <div class="example-card">
        <h4>3. Com Loading State</h4>
        <pre><code>const AsyncComponent = defineAsyncComponent({
  loader: () => import('./MyComponent.vue'),
  loadingComponent: LoadingSpinner,
  errorComponent: ErrorComponent,
  delay: 200,
  timeout: 3000
})</code></pre>
      </div>

      <div class="example-card">
        <h4>4. Suspense (Vue 3)</h4>
        <pre><code>&lt;Suspense&gt;
  &lt;template #default&gt;
    &lt;AsyncComponent /&gt;
  &lt;/template&gt;
  &lt;template #fallback&gt;
    &lt;div&gt;Loading...&lt;/div&gt;
  &lt;/template&gt;
&lt;/Suspense&gt;</code></pre>
      </div>
    </div>

    <div class="benefits-section">
      <h3>✅ Benefícios do Lazy Loading</h3>
      <div class="benefits-grid">
        <div class="benefit-card">
          <span class="benefit-icon">🚀</span>
          <h4>Performance</h4>
          <p>Reduz o tempo de carregamento inicial da aplicação</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon">📦</span>
          <h4>Bundle Size</h4>
          <p>Divide o código em chunks menores</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon">💾</span>
          <h4>Memória</h4>
          <p>Carrega apenas o que é necessário</p>
        </div>
        <div class="benefit-card">
          <span class="benefit-icon">📊</span>
          <h4>UX</h4>
          <p>Melhora a experiência do usuário</p>
        </div>
      </div>
    </div>

    <div class="comparison-section">
      <h3>⚖️ Lazy Loading vs Normal Loading</h3>
      <div class="comparison-grid">
        <div class="comparison-card normal">
          <h4>🐌 Normal Loading</h4>
          <ul>
            <li>Todo o código carregado no início</li>
            <li>Bundle inicial maior</li>
            <li>Tempo de carregamento inicial maior</li>
            <li>Navegação instantânea entre páginas</li>
          </ul>
        </div>
        <div class="comparison-card lazy">
          <h4>⚡ Lazy Loading</h4>
          <ul>
            <li>Código carregado sob demanda</li>
            <li>Bundle inicial menor</li>
            <li>Carregamento inicial mais rápido</li>
            <li>Pequeno delay na primeira visita</li>
          </ul>
        </div>
      </div>
    </div>

    <div class="actions">
      <button @click="reloadComponent">Recarregar Componente</button>
      <button @click="simulateError">Simular Erro</button>
      <button @click="goBack">Voltar</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const loadTime = ref(0)
const progress = ref(0)
const loadStatus = ref('Carregando...')

onMounted(() => {
  simulateLoading()
})

function simulateLoading() {
  const startTime = Date.now()
  progress.value = 0
  loadStatus.value = 'Carregando...'

  const interval = setInterval(() => {
    progress.value += Math.random() * 15

    if (progress.value >= 100) {
      progress.value = 100
      loadStatus.value = 'Carregado com sucesso!'
      loadTime.value = Date.now() - startTime
      clearInterval(interval)
    }
  }, 50)
}

function reloadComponent() {
  loadTime.value = 0
  simulateLoading()
}

function simulateError() {
  loadStatus.value = 'Erro no carregamento!'
  progress.value = 0
}

function goBack() {
  router.go(-1)
}
</script>

<style scoped>
.lazy-component {
  padding: 1rem;
  max-width: 1000px;
  margin: 0 auto;
}

.lazy-component h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.lazy-component > p {
  color: #666;
  margin-bottom: 2rem;
}

.info-section {
  background: #e3f2fd;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  border-left: 4px solid #2196f3;
}

.info-section h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.demo-section {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  border-left: 4px solid #42b883;
}

.demo-section h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.progress-bar {
  width: 100%;
  height: 20px;
  background: #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  margin: 1rem 0;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #42b883, #369870);
  transition: width 0.3s ease;
  border-radius: 10px;
}

.code-examples {
  margin-bottom: 2rem;
}

.code-examples h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.example-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  margin-bottom: 1rem;
  overflow: hidden;
}

.example-card h4 {
  background: #f8f9fa;
  padding: 1rem;
  margin: 0;
  color: #2c3e50;
  border-bottom: 1px solid #e0e0e0;
}

.example-card pre {
  margin: 0;
  padding: 1rem;
  background: #2d3748;
  color: #e2e8f0;
  overflow-x: auto;
}

.example-card code {
  font-size: 0.85rem;
  line-height: 1.4;
}

.benefits-section {
  background: #e8f5e8;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  border-left: 4px solid #4caf50;
}

.benefits-section h3 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.benefit-card {
  background: white;
  padding: 1.5rem;
  border-radius: 6px;
  text-align: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.benefit-icon {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.5rem;
}

.benefit-card h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.benefit-card p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.comparison-section {
  background: #fff3e0;
  padding: 1.5rem;
  border-radius: 8px;
  margin-bottom: 2rem;
  border-left: 4px solid #ff9800;
}

.comparison-section h3 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.comparison-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}

.comparison-card {
  background: white;
  padding: 1.5rem;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.comparison-card.normal {
  border-left: 4px solid #f44336;
}

.comparison-card.lazy {
  border-left: 4px solid #4caf50;
}

.comparison-card h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.comparison-card ul {
  margin: 0;
  padding-left: 1.2rem;
}

.comparison-card li {
  margin: 0.5rem 0;
  color: #666;
}

.actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
}

button {
  background: #42b883;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background: #369870;
}

button:nth-child(2) {
  background: #f44336;
}

button:nth-child(2):hover {
  background: #d32f2f;
}

button:nth-child(3) {
  background: #9e9e9e;
}

button:nth-child(3):hover {
  background: #757575;
}
</style>

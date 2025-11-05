<template>
  <div class="lifecycle-demo">
    <h2>🔄 Lifecycle Hooks (equivalente ao useEffect)</h2>

    <div class="demo-section">
      <h3>Timer com Cleanup</h3>
      <p>Segundos: {{ seconds }}</p>
      <p>Status: {{ timerStatus }}</p>
      <button @click="toggleTimer">{{ isTimerRunning ? 'Pausar' : 'Iniciar' }}</button>
    </div>

    <div class="demo-section">
      <h3>API Data Fetching</h3>
      <div v-if="loading">Carregando dados...</div>
      <div v-else-if="error" class="error">Erro: {{ error }}</div>
      <div v-else>
        <p>Usuário: {{ userData?.name || 'N/A' }}</p>
        <p>Email: {{ userData?.email || 'N/A' }}</p>
        <button @click="fetchUserData">Recarregar Dados</button>
      </div>
    </div>

    <div class="demo-section">
      <h3>Window Resize Listener</h3>
      <p>Largura da janela: {{ windowWidth }}px</p>
      <p>Altura da janela: {{ windowHeight }}px</p>
    </div>

    <div class="demo-section">
      <h3>Component State</h3>
      <p>Componente foi montado: {{ isMounted ? 'Sim' : 'Não' }}</p>
      <p>Número de re-renders: {{ renderCount }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, onUpdated, watch, watchEffect, nextTick } from 'vue'

// Estado reativo
const seconds = ref(0)
const isTimerRunning = ref(false)
const timerStatus = ref('Parado')
const isMounted = ref(false)
const renderCount = ref(0)

// Estado para API
const loading = ref(false)
const error = ref<string | null>(null)
const userData = ref<{ name: string; email: string } | null>(null)

// Estado para window resize
const windowWidth = ref(0)
const windowHeight = ref(0)

// Referência do timer
let timerInterval: number | null = null

// onMounted - Equivalente ao useEffect(() => {}, []) no React
onMounted(() => {
  console.log('✅ Componente montado (onMounted)')
  isMounted.value = true

  // Configurar window resize listener
  updateWindowSize()
  window.addEventListener('resize', updateWindowSize)

  // Fetch inicial de dados
  fetchUserData()
})

// onUnmounted - Cleanup (equivalente ao return function no useEffect)
onUnmounted(() => {
  console.log('❌ Componente desmontado (onUnmounted)')

  // Limpar timer
  if (timerInterval) {
    clearInterval(timerInterval)
  }

  // Remover event listener
  window.removeEventListener('resize', updateWindowSize)
})

// onUpdated - Comentado para evitar loops infinitos em testes
// NOTA: onUpdated equivale ao useEffect sem dependências no React
// onUpdated(() => {
//   console.log('🔄 Componente atualizado')
// })

// watchEffect - Equivalente ao useEffect que detecta dependências automaticamente
watchEffect(() => {
  // Esta função roda automaticamente quando qualquer dependência reativa muda
  if (isTimerRunning.value) {
    timerStatus.value = 'Rodando'
  } else {
    timerStatus.value = seconds.value > 0 ? 'Pausado' : 'Parado'
  }
})

// watch - Equivalente ao useEffect([dependency]) com dependência específica
watch(isTimerRunning, (newValue, oldValue) => {
  console.log(`Timer status mudou: ${oldValue} → ${newValue}`)

  if (newValue) {
    startTimer()
  } else {
    stopTimer()
  }
})

// Funções
function toggleTimer() {
  isTimerRunning.value = !isTimerRunning.value
}

function startTimer() {
  if (timerInterval) return

  timerInterval = setInterval(() => {
    seconds.value++
  }, 1000)
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
}

async function fetchUserData() {
  loading.value = true
  error.value = null

  try {
    // Simular chamada API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simular dados mockados
    userData.value = {
      name: `Usuário ${Math.floor(Math.random() * 1000)}`,
      email: `user${Math.floor(Math.random() * 1000)}@example.com`,
    }
  } catch (err) {
    error.value = err instanceof Error ? err.message : 'Erro desconhecido'
  } finally {
    loading.value = false
  }
}

function updateWindowSize() {
  windowWidth.value = window.innerWidth
  windowHeight.value = window.innerHeight
}
</script>

<style scoped>
.lifecycle-demo {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.demo-section {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #ff9800;
}

.demo-section h3 {
  color: #2c3e50;
  margin-top: 0;
}

.error {
  color: #d32f2f;
  background: #ffebee;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #f8bbd9;
}

button {
  background: #ff9800;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background: #f57c00;
}

p {
  margin: 0.5rem 0;
}
</style>

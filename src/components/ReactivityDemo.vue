<template>
  <div class="reactivity-demo">
    <h3>⚡ Sistema de Reatividade do Vue</h3>

    <!-- ref() - Similar ao useState para primitivos -->
    <section class="demo-section ref-section">
      <h4>ref() - Estado primitivo (como useState)</h4>
      <p data-testid="ref-count-display">Contador: {{ count }}</p>
      <div class="controls">
        <button @click="increment" data-testid="increment-ref-btn">+1</button>
        <button @click="decrement" data-testid="decrement-ref-btn">-1</button>
        <button @click="reset" data-testid="reset-ref-btn">Reset</button>
      </div>
    </section>

    <!-- reactive() - Para objetos complexos -->
    <section class="demo-section reactive-section">
      <h4>reactive() - Estado de objeto</h4>
      <p data-testid="reactive-user-name">Nome: {{ user.name }}</p>
      <p data-testid="reactive-user-age">Idade: {{ user.age }}</p>
      <div class="controls">
        <input v-model="user.name" placeholder="Nome" data-testid="reactive-name-input" />
        <input
          v-model.number="user.age"
          type="number"
          placeholder="Idade"
          data-testid="reactive-age-input"
        />
      </div>
    </section>

    <!-- computed() - Similar ao useMemo -->
    <section class="demo-section computed-section">
      <h4>computed() - Estado derivado (como useMemo)</h4>
      <p data-testid="computed-display">{{ userInfo }}</p>
    </section>

    <!-- Debug e monitoring -->
    <section class="demo-section">
      <h4>Debug & Monitoring</h4>
      <p data-testid="render-count">Renderizações: {{ renderCount }}</p>
      <button @click="showDebug = !showDebug" data-testid="debug-toggle">
        {{ showDebug ? 'Ocultar' : 'Mostrar' }} Debug
      </button>

      <div v-if="showDebug" class="debug-info">
        <h5>🐛 Debug Info</h5>
        <pre>{{ debugInfo }}</pre>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'

// ref() - Para valores primitivos (como useState no React)
const count = ref(0)

// reactive() - Para objetos (como useState com objeto no React)
const user = reactive({
  name: 'João',
  age: 25,
})

// Estados para debug e monitoramento
const showDebug = ref(false)
const renderCount = ref(0)

// computed() - Estado derivado (como useMemo no React)
const userInfo = computed(() => {
  const ageCategory = user.age < 18 ? 'menor' : user.age >= 65 ? 'idoso' : 'adulto'
  return `${user.name} tem ${user.age} anos e é ${ageCategory}`
})

const debugInfo = computed(() => ({
  count: count.value,
  user: { ...user },
  renderCount: renderCount.value,
  timestamp: new Date().toISOString(),
}))

// Funções (como as funções dentro de componentes React)
function increment() {
  count.value++
  renderCount.value++ // Simular renderização
}

function decrement() {
  count.value--
  renderCount.value++ // Simular renderização
}

function reset() {
  count.value = 0
  renderCount.value++ // Simular renderização
}

// watch() - Equivalente ao useEffect com dependências
watch(count, (newValue, oldValue) => {
  console.log(`Counter mudou de ${oldValue} para ${newValue}`)
})

watch([() => user.name, () => user.age], ([newName, newAge], [oldName, oldAge]) => {
  console.log(`Usuário mudou: ${oldName}(${oldAge}) → ${newName}(${newAge})`)
})
</script>

<style scoped>
.reactivity-demo {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

.demo-section {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #42b883;
}

.demo-section h3 {
  color: #2c3e50;
  margin-top: 0;
}

button {
  background: #42b883;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 0.5rem;
  transition: background-color 0.2s;
}

button:hover {
  background: #369870;
}

p {
  margin: 0.5rem 0;
}
</style>

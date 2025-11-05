<template>
  <div class="concepts-summary">
    <h2>📚 Resumo dos Conceitos Vue 3</h2>
    <p class="intro">
      Aqui está um guia de referência rápida dos conceitos que você aprendeu, com comparações ao
      React:
    </p>

    <div class="concepts-grid">
      <!-- Reatividade -->
      <div class="concept-card">
        <h3>⚡ Reatividade</h3>
        <div class="comparison">
          <div class="vue-side">
            <h4>Vue 3</h4>
            <pre><code>// Valores primitivos
const count = ref(0)

// Objetos
const user = reactive({ name: 'João' })

// Estado derivado
const doubleCount = computed(() => count.value * 2)</code></pre>
          </div>
          <div class="react-side">
            <h4>React</h4>
            <pre><code>// useState para valores
const [count, setCount] = useState(0)

// useState para objetos
const [user, setUser] = useState({ name: 'João' })

// useMemo para derivados
const doubleCount = useMemo(() => count * 2, [count])</code></pre>
          </div>
        </div>
      </div>

      <!-- Lifecycle -->
      <div class="concept-card">
        <h3>🔄 Lifecycle</h3>
        <div class="comparison">
          <div class="vue-side">
            <h4>Vue 3</h4>
            <pre><code>// Equivalente ao useEffect(() => {}, [])
onMounted(() => {
  console.log('Componente montado')
})

// Cleanup
onUnmounted(() => {
  console.log('Componente desmontado')
})

// Watch específico
watch(count, (newVal, oldVal) => {
  console.log(`${oldVal} → ${newVal}`)
})</code></pre>
          </div>
          <div class="react-side">
            <h4>React</h4>
            <pre><code>// useEffect no mount
useEffect(() => {
  console.log('Componente montado')
  
  // Cleanup
  return () => {
    console.log('Componente desmontado')
  }
}, [])

// useEffect com dependência
useEffect(() => {
  console.log('Count mudou:', count)
}, [count])</code></pre>
          </div>
        </div>
      </div>

      <!-- Props e Comunicação -->
      <div class="concept-card">
        <h3>💬 Props & Comunicação</h3>
        <div class="comparison">
          <div class="vue-side">
            <h4>Vue 3</h4>
            <pre><code>// Props tipadas
const props = defineProps&lt;{
  message: string
  count: number
}&gt;()

// Emits (eventos para pai)
const emit = defineEmits&lt;{
  (e: 'update', value: string): void
}&gt;()

// Usar
emit('update', 'nova mensagem')</code></pre>
          </div>
          <div class="react-side">
            <h4>React</h4>
            <pre><code>// Props interface
interface Props {
  message: string
  count: number
  onUpdate: (value: string) => void
}

// Componente
function MyComponent({ message, count, onUpdate }: Props) {
  // Chamar callback do pai
  onUpdate('nova mensagem')
}</code></pre>
          </div>
        </div>
      </div>

      <!-- Renderização Condicional -->
      <div class="concept-card">
        <h3>🎯 Renderização Condicional</h3>
        <div class="comparison">
          <div class="vue-side">
            <h4>Vue 3</h4>
            <pre><code>&lt;div v-if="isLoggedIn"&gt;
  Usuário logado
&lt;/div&gt;
&lt;div v-else&gt;
  Faça login
&lt;/div&gt;

&lt;div v-for="item in items" :key="item.id"&gt;
  &#123;&#123; item.name &#125;&#125;
&lt;/div&gt;</code></pre>
          </div>
          <div class="react-side">
            <h4>React</h4>
            <pre><code>{isLoggedIn ? (
  &lt;div&gt;Usuário logado&lt;/div&gt;
) : (
  &lt;div&gt;Faça login&lt;/div&gt;
)}

{items.map(item => (
  &lt;div key={item.id}&gt;
    {item.name}
  &lt;/div&gt;
))}</code></pre>
          </div>
        </div>
      </div>

      <!-- Two-way Binding -->
      <div class="concept-card">
        <h3>🔄 Two-way Binding</h3>
        <div class="comparison">
          <div class="vue-side">
            <h4>Vue 3</h4>
            <pre><code>const inputValue = ref('')

&lt;input v-model="inputValue" /&gt;

// Equivale a:
&lt;input 
  :value="inputValue" 
  @input="inputValue = $event.target.value"
/&gt;</code></pre>
          </div>
          <div class="react-side">
            <h4>React</h4>
            <pre><code>const [inputValue, setInputValue] = useState('')

&lt;input 
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
/&gt;</code></pre>
          </div>
        </div>
      </div>

      <!-- Slots vs Children -->
      <div class="concept-card">
        <h3>📦 Slots vs Children</h3>
        <div class="comparison">
          <div class="vue-side">
            <h4>Vue 3</h4>
            <pre><code>// Componente pai
&lt;ChildComponent&gt;
  &lt;template #header&gt;Header&lt;/template&gt;
  &lt;p&gt;Conteúdo default&lt;/p&gt;
&lt;/ChildComponent&gt;

// Componente filho
&lt;template&gt;
  &lt;slot name="header" /&gt;
  &lt;slot /&gt;
&lt;/template&gt;</code></pre>
          </div>
          <div class="react-side">
            <h4>React</h4>
            <pre><code>// Componente pai
&lt;ChildComponent header={&lt;div&gt;Header&lt;/div&gt;}&gt;
  &lt;p&gt;Conteúdo default&lt;/p&gt;
&lt;/ChildComponent&gt;

// Componente filho
function ChildComponent({ header, children }) {
  return (
    &lt;&gt;
      {header}
      {children}
    &lt;/&gt;
  )
}</code></pre>
          </div>
        </div>
      </div>
    </div>

    <!-- Próximos Passos -->
    <div class="next-steps">
      <h3>🚀 Próximos Passos Importantes</h3>
      <div class="steps-grid">
        <div class="step-card">
          <h4>📍 Vue Router</h4>
          <p>Navegação entre páginas, rotas aninhadas, guards</p>
          <ul>
            <li>Configuração de rotas</li>
            <li>Lazy loading de componentes</li>
            <li>Route guards (beforeEnter, etc.)</li>
          </ul>
        </div>

        <div class="step-card">
          <h4>🗃️ Pinia (Estado Global)</h4>
          <p>Gerenciamento de estado global (equivalente ao Redux/Zustand)</p>
          <ul>
            <li>Stores com Composition API</li>
            <li>Actions e getters</li>
            <li>Persistência de estado</li>
          </ul>
        </div>

        <div class="step-card">
          <h4>🔧 Composables</h4>
          <p>Custom hooks do Vue (lógica reutilizável)</p>
          <ul>
            <li>useApi(), useAuth(), useLocalStorage()</li>
            <li>Abstrair lógica complexa</li>
            <li>Testabilidade</li>
          </ul>
        </div>

        <div class="step-card">
          <h4>🧪 Testing</h4>
          <p>Testes com Vue Test Utils + Vitest</p>
          <ul>
            <li>Unit tests de componentes</li>
            <li>Mocking de composables</li>
            <li>E2E com Cypress</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Recursos Úteis -->
    <div class="resources">
      <h3>📖 Recursos para Continuar Aprendendo</h3>
      <div class="resources-list">
        <a href="https://vuejs.org/guide/" target="_blank" class="resource-link">
          📚 Documentação Oficial Vue 3
        </a>
        <a href="https://pinia.vuejs.org/" target="_blank" class="resource-link">
          🗃️ Pinia (State Management)
        </a>
        <a href="https://router.vuejs.org/" target="_blank" class="resource-link">
          📍 Vue Router
        </a>
        <a href="https://test-utils.vuejs.org/" target="_blank" class="resource-link">
          🧪 Vue Test Utils
        </a>
        <a href="https://vueuse.org/" target="_blank" class="resource-link">
          🔧 VueUse (Composables Collection)
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Este componente é puramente presentacional, então não precisa de lógica
</script>

<style scoped>
.concepts-summary {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.intro {
  font-size: 1.1rem;
  color: #666;
  text-align: center;
  margin-bottom: 3rem;
}

.concepts-grid {
  display: grid;
  gap: 2rem;
  margin-bottom: 3rem;
}

.concept-card {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b883;
}

.concept-card h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.comparison {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.vue-side,
.react-side {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
}

.vue-side h4 {
  color: #42b883;
  margin: 0 0 0.5rem 0;
}

.react-side h4 {
  color: #61dafb;
  margin: 0 0 0.5rem 0;
}

pre {
  margin: 0;
  overflow-x: auto;
}

code {
  font-size: 0.85rem;
  line-height: 1.4;
}

.next-steps {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 2rem;
  margin-bottom: 3rem;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.step-card {
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.step-card h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.step-card p {
  color: #666;
  margin: 0 0 1rem 0;
}

.step-card ul {
  margin: 0;
  padding-left: 1.2rem;
}

.step-card li {
  color: #666;
  margin: 0.25rem 0;
}

.resources {
  background: #e3f2fd;
  border-radius: 8px;
  padding: 2rem;
  text-align: center;
}

.resources h3 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.resources-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.resource-link {
  display: inline-block;
  background: #42b883;
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  transition: background-color 0.2s;
}

.resource-link:hover {
  background: #369870;
}

/* Responsive design */
@media (max-width: 768px) {
  .concepts-summary {
    padding: 1rem;
  }

  .comparison {
    grid-template-columns: 1fr;
  }

  .vue-side,
  .react-side {
    margin-bottom: 1rem;
  }

  .steps-grid {
    grid-template-columns: 1fr;
  }

  .resources-list {
    flex-direction: column;
    align-items: center;
  }

  .resource-link {
    display: block;
    text-align: center;
  }

  code {
    font-size: 0.75rem;
  }
}
</style>

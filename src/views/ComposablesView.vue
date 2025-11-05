<template>
  <div class="composables-demo">
    <h1>Composables Demo</h1>
    <p class="subtitle">
      Demonstração de <strong>composables</strong> - equivalente aos custom hooks do React
    </p>

    <!-- useLocalStorage String Demo -->
    <section class="demo-section">
      <h2>useLocalStorage - String</h2>
      <div class="demo-box">
        <input v-model="userName" placeholder="Digite seu nome" type="text" />
        <p>Nome salvo: {{ userName }}</p>
        <button @click="clearUserName">Limpar</button>
        <small>O nome é salvo automaticamente no localStorage!</small>
      </div>
    </section>

    <!-- useLocalStorage Object Demo -->
    <section class="demo-section">
      <h2>useLocalStorage - Object</h2>
      <div class="demo-box">
        <div class="form-group">
          <label>Email:</label>
          <input v-model="userProfile.email" type="email" />
        </div>
        <div class="form-group">
          <label>Idade:</label>
          <input v-model.number="userProfile.age" type="number" />
        </div>
        <div class="form-group">
          <label>
            <input v-model="userProfile.notifications" type="checkbox" />
            Receber notificações
          </label>
        </div>
        <div class="profile-display">
          <h3>Perfil atual:</h3>
          <pre>{{ JSON.stringify(userProfile, null, 2) }}</pre>
        </div>
        <button @click="resetProfile">Resetar Perfil</button>
      </div>
    </section>

    <!-- useLocalStorage Array Demo -->
    <section class="demo-section">
      <h2>useLocalStorage - Array</h2>
      <div class="demo-box">
        <div class="todo-input">
          <input v-model="newTodo" @keyup.enter="addTodo" placeholder="Nova tarefa..." />
          <button @click="addTodo">Adicionar</button>
        </div>
        <ul class="todo-list">
          <li v-for="(todo, index) in todos" :key="index" class="todo-item">
            <span>{{ todo }}</span>
            <button @click="removeTodo(index)" class="remove-btn">×</button>
          </li>
        </ul>
        <p v-if="todos.length === 0" class="empty-state">
          Nenhuma tarefa ainda. Adicione uma acima!
        </p>
        <button @click="clearTodos" v-if="todos.length > 0">Limpar todas</button>
      </div>
    </section>

    <!-- Comparação com React -->
    <section class="demo-section">
      <h2>🔄 Comparação com React</h2>
      <div class="comparison-box">
        <div class="react-side">
          <h3>React (Custom Hook)</h3>
          <pre><code>// Custom Hook React
function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

// Uso no componente
function MyComponent() {
  const [name, setName] = useLocalStorage('name', '');
  
  return (
    &lt;input 
      value={name} 
      onChange={(e) => setName(e.target.value)} 
    /&gt;
  );
}</code></pre>
        </div>

        <div class="vue-side">
          <h3>Vue (Composable)</h3>
          <pre><code>// Composable Vue
export function useLocalStorage(key, defaultValue) {
  const state = ref(defaultValue);
  
  // Ler do localStorage na inicialização
  const stored = localStorage.getItem(key);
  if (stored) {
    state.value = JSON.parse(stored);
  }
  
  // Watch para salvar mudanças
  watch(state, (newValue) => {
    localStorage.setItem(key, JSON.stringify(newValue));
  }, { deep: true });
  
  return [state, setValue, removeValue];
}

// Uso no componente
&lt;script setup lang="ts"&gt;
const [userName] = useLocalStorageString('userName', '');
&lt;/script&gt;

&lt;template&gt;
  &lt;input v-model="userName" /&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>
    </section>

    <!-- Conceitos Chave -->
    <section class="demo-section">
      <h2>💡 Conceitos Chave</h2>
      <div class="concepts-box">
        <div class="concept">
          <h3>Reutilização de Lógica</h3>
          <p>Composables permitem extrair e reutilizar lógica reativa entre componentes.</p>
        </div>
        <div class="concept">
          <h3>Reatividade Automática</h3>
          <p>O sistema reativo do Vue sincroniza automaticamente mudanças com o localStorage.</p>
        </div>
        <div class="concept">
          <h3>TypeScript Support</h3>
          <p>Tipagem forte com inferência automática para melhor DX.</p>
        </div>
        <div class="concept">
          <h3>Cleanup Automático</h3>
          <p>Vue cuida automaticamente da limpeza de watchers quando o componente é desmontado.</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  useLocalStorageString,
  useLocalStorageObject,
  useLocalStorageArray,
} from '@/composables/useLocalStorage'

// useLocalStorage para string
const [userName, setUserName, clearUserName] = useLocalStorageString('demo-userName', '')

// useLocalStorage para objeto
const [userProfile, setUserProfile, resetProfile] = useLocalStorageObject('demo-userProfile', {
  email: '',
  age: 0,
  notifications: true,
})

// useLocalStorage para array
const [todos, setTodos, clearTodos] = useLocalStorageArray<string>('demo-todos', [])

// Estado local para novo todo
const newTodo = ref('')

// Funções para gerenciar todos
function addTodo() {
  if (newTodo.value.trim()) {
    setTodos([...todos.value, newTodo.value.trim()])
    newTodo.value = ''
  }
}

function removeTodo(index: number) {
  const newTodos = todos.value.filter((_, i) => i !== index)
  setTodos(newTodos)
}
</script>

<style scoped>
.composables-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.subtitle {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
}

.demo-section {
  margin-bottom: 3rem;
  padding: 1.5rem;
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  background: #f9f9f9;
}

.demo-section h2 {
  margin-top: 0;
  color: #2c3e50;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

.demo-box {
  background: white;
  padding: 1.5rem;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-group input[type='checkbox'] {
  width: auto;
  margin-right: 0.5rem;
}

.profile-display {
  margin: 1rem 0;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
  border-left: 4px solid #3498db;
}

.profile-display pre {
  margin: 0;
  font-size: 0.9rem;
}

.todo-input {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.todo-input input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.todo-list {
  list-style: none;
  padding: 0;
  margin: 1rem 0;
}

.todo-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  background: #f8f9fa;
  border-radius: 4px;
  border-left: 3px solid #28a745;
}

.remove-btn {
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  cursor: pointer;
  font-weight: bold;
}

.remove-btn:hover {
  background: #c82333;
}

.empty-state {
  text-align: center;
  color: #666;
  font-style: italic;
  margin: 1rem 0;
}

.comparison-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 1rem;
}

.react-side,
.vue-side {
  background: white;
  padding: 1.5rem;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.react-side h3 {
  color: #61dafb;
  margin-top: 0;
}

.vue-side h3 {
  color: #4fc08d;
  margin-top: 0;
}

.comparison-box pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.85rem;
  line-height: 1.4;
}

.concepts-box {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.concept {
  background: white;
  padding: 1.5rem;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #3498db;
}

.concept h3 {
  margin-top: 0;
  color: #2c3e50;
}

.concept p {
  margin-bottom: 0;
  color: #666;
  line-height: 1.5;
}

button {
  background: #3498db;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;
}

button:hover {
  background: #2980b9;
}

small {
  color: #666;
  font-style: italic;
  display: block;
  margin-top: 0.5rem;
}

@media (max-width: 768px) {
  .comparison-box {
    grid-template-columns: 1fr;
  }

  .concepts-box {
    grid-template-columns: 1fr;
  }
}
</style>

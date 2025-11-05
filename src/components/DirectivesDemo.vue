<template>
  <div class="directives-demo">
    <h2>🎯 Diretivas Vue (Controle de Renderização)</h2>

    <!-- v-if/v-else - Renderização condicional (como {condition && <Component />} no React) -->
    <section class="demo-section">
      <h3>v-if / v-else-if / v-else</h3>
      <div class="controls">
        <button @click="userType = 'admin'">Admin</button>
        <button @click="userType = 'user'">User</button>
        <button @click="userType = 'guest'">Guest</button>
      </div>

      <div class="conditional-content">
        <div v-if="userType === 'admin'" class="admin-panel">
          🛡️ Painel de Administrador
          <p>Acesso total ao sistema</p>
        </div>
        <div v-else-if="userType === 'user'" class="user-panel">
          👤 Painel de Usuário
          <p>Acesso limitado</p>
        </div>
        <div v-else class="guest-panel">
          👻 Visitante
          <p>Acesso público apenas</p>
        </div>
      </div>
    </section>

    <!-- v-show - Toggle de visibilidade (display: none) -->
    <section class="demo-section">
      <h3>v-show vs v-if</h3>
      <div class="controls">
        <label>
          <input type="checkbox" v-model="showWithVShow" />
          Mostrar com v-show (DOM permanece)
        </label>
        <label>
          <input type="checkbox" v-model="showWithVIf" />
          Mostrar com v-if (DOM é removido)
        </label>
      </div>

      <div v-show="showWithVShow" class="demo-box show-box">
        📦 v-show: Element permanece no DOM, apenas hidden
      </div>
      <div v-if="showWithVIf" class="demo-box if-box">
        🗑️ v-if: Element é removido/adicionado ao DOM
      </div>
    </section>

    <!-- v-for - Lista de elementos (como .map() no React) -->
    <section class="demo-section">
      <h3>v-for - Renderização de Listas</h3>
      <div class="controls">
        <button @click="addTodo">Adicionar Todo</button>
        <button @click="shuffleTodos">Embaralhar</button>
        <button @click="clearTodos">Limpar Todos</button>
      </div>

      <!-- Lista simples -->
      <div class="todo-list">
        <div
          v-for="todo in todos"
          :key="todo.id"
          class="todo-item"
          :class="{ completed: todo.completed }"
        >
          <input type="checkbox" v-model="todo.completed" :id="`todo-${todo.id}`" />
          <label :for="`todo-${todo.id}`">{{ todo.text }}</label>
          <button @click="removeTodo(todo.id)" class="remove-btn">❌</button>
        </div>
      </div>

      <!-- v-for com index -->
      <h4>Com índice:</h4>
      <ul>
        <li v-for="(todo, index) in todos" :key="todo.id">{{ index + 1 }}. {{ todo.text }}</li>
      </ul>

      <!-- v-for com objeto -->
      <h4>Iterando objeto:</h4>
      <div class="user-info">
        <div v-for="(value, key) in userInfo" :key="key">
          <strong>{{ key }}:</strong> {{ value }}
        </div>
      </div>
    </section>

    <!-- v-model - Two-way binding (como useState + onChange no React) -->
    <section class="demo-section">
      <h3>v-model - Two-way Data Binding</h3>

      <div class="form-controls">
        <!-- Input text -->
        <div class="input-group">
          <label>Nome:</label>
          <input v-model="formData.name" type="text" placeholder="Digite seu nome" />
          <span>Valor: {{ formData.name }}</span>
        </div>

        <!-- Textarea -->
        <div class="input-group">
          <label>Mensagem:</label>
          <textarea v-model="formData.message" placeholder="Digite sua mensagem"></textarea>
          <span>Caracteres: {{ formData.message.length }}</span>
        </div>

        <!-- Select -->
        <div class="input-group">
          <label>País:</label>
          <select v-model="formData.country">
            <option value="">Selecione um país</option>
            <option value="br">Brasil</option>
            <option value="us">Estados Unidos</option>
            <option value="ca">Canadá</option>
          </select>
          <span>Selecionado: {{ formData.country }}</span>
        </div>

        <!-- Checkbox multiple -->
        <div class="input-group">
          <label>Hobbies:</label>
          <div class="checkbox-group">
            <label v-for="hobby in availableHobbies" :key="hobby">
              <input type="checkbox" :value="hobby" v-model="formData.hobbies" />
              {{ hobby }}
            </label>
          </div>
          <span>Selecionados: {{ formData.hobbies.join(', ') }}</span>
        </div>

        <!-- Radio -->
        <div class="input-group">
          <label>Gênero:</label>
          <div class="radio-group">
            <label v-for="gender in ['Masculino', 'Feminino', 'Outro']" :key="gender">
              <input type="radio" :value="gender" v-model="formData.gender" />
              {{ gender }}
            </label>
          </div>
          <span>Selecionado: {{ formData.gender }}</span>
        </div>
      </div>
    </section>

    <!-- Modificadores de eventos -->
    <section class="demo-section">
      <h3>Modificadores de Eventos</h3>
      <div class="event-modifiers">
        <button @click.once="handleOnceClick">Clique apenas uma vez</button>
        <button @click.prevent="handlePreventDefault">Prevent Default</button>
        <div @click="handleOuterClick" class="click-area">
          Área externa
          <button @click.stop="handleInnerClick" class="inner-button">Stop Propagation</button>
        </div>
        <input @keyup.enter="handleEnterKey" placeholder="Pressione Enter" />
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

// Estado para v-if/v-else
const userType = ref<'admin' | 'user' | 'guest'>('guest')

// Estado para v-show
const showWithVShow = ref(true)
const showWithVIf = ref(true)

// Estado para v-for (todos)
interface Todo {
  id: number
  text: string
  completed: boolean
}

const todos = ref<Todo[]>([
  { id: 1, text: 'Aprender Vue 3', completed: false },
  { id: 2, text: 'Criar componentes', completed: true },
  { id: 3, text: 'Implementar Pinia', completed: false },
])

let nextTodoId = 4

// Objeto para iteração
const userInfo = reactive({
  nome: 'João Silva',
  idade: 28,
  profissao: 'Desenvolvedor',
  cidade: 'São Paulo',
})

// Estado do formulário (v-model)
const formData = reactive({
  name: '',
  message: '',
  country: '',
  hobbies: [] as string[],
  gender: '',
})

const availableHobbies = ['Programação', 'Leitura', 'Esportes', 'Música', 'Viagem']

// Funções para todos
function addTodo() {
  const newTodo: Todo = {
    id: nextTodoId++,
    text: `Nova tarefa ${nextTodoId - 1}`,
    completed: false,
  }
  todos.value.push(newTodo)
}

function removeTodo(id: number) {
  const index = todos.value.findIndex((todo) => todo.id === id)
  if (index > -1) {
    todos.value.splice(index, 1)
  }
}

function shuffleTodos() {
  todos.value = [...todos.value].sort(() => Math.random() - 0.5)
}

function clearTodos() {
  todos.value = []
}

// Funções para modificadores de eventos
function handleOnceClick() {
  alert('Este botão só funciona uma vez!')
}

function handlePreventDefault(event: Event) {
  alert('Default behavior prevented!')
}

function handleOuterClick() {
  console.log('Outer clicked')
}

function handleInnerClick() {
  console.log('Inner clicked (propagation stopped)')
}

function handleEnterKey(event: KeyboardEvent) {
  const target = event.target as HTMLInputElement
  alert(`Enter pressionado: ${target.value}`)
  target.value = ''
}
</script>

<style scoped>
.directives-demo {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

.demo-section {
  background: #f5f5f5;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #9c27b0;
}

.demo-section h3 {
  color: #2c3e50;
  margin-top: 0;
}

.controls {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.conditional-content {
  margin-top: 1rem;
}

.admin-panel,
.user-panel,
.guest-panel {
  padding: 1rem;
  border-radius: 4px;
  margin: 0.5rem 0;
}

.admin-panel {
  background: #e8f5e8;
  border: 1px solid #4caf50;
}
.user-panel {
  background: #e3f2fd;
  border: 1px solid #2196f3;
}
.guest-panel {
  background: #fff3e0;
  border: 1px solid #ff9800;
}

.demo-box {
  padding: 1rem;
  margin: 0.5rem 0;
  border-radius: 4px;
}

.show-box {
  background: #f3e5f5;
  border: 1px solid #9c27b0;
}
.if-box {
  background: #e8f5e8;
  border: 1px solid #4caf50;
}

.todo-list {
  margin: 1rem 0;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem;
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  margin: 0.25rem 0;
}

.todo-item.completed {
  opacity: 0.6;
  text-decoration: line-through;
}

.remove-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.8rem;
}

.user-info {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.form-controls {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.input-group label {
  font-weight: bold;
}

.input-group input,
.input-group textarea,
.input-group select {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.checkbox-group,
.radio-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.checkbox-group label,
.radio-group label {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-weight: normal;
}

.event-modifiers {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.click-area {
  background: #e3f2fd;
  padding: 2rem;
  border: 2px dashed #2196f3;
  text-align: center;
  cursor: pointer;
}

.inner-button {
  background: #f44336;
  margin-top: 1rem;
}

.inner-button:hover {
  background: #d32f2f;
}

button {
  background: #9c27b0;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background: #7b1fa2;
}

input[type='checkbox'],
input[type='radio'] {
  margin: 0;
}
</style>

<template>
  <div class="pinia-demo">
    <h2>🗃️ Pinia State Management</h2>
    <p>Demonstração completa do gerenciamento de estado global com Pinia</p>

    <!-- Counter Store Demo -->
    <section class="store-section">
      <h3>🔢 Counter Store</h3>
      <div class="store-content">
        <div class="counter-display">
          <div class="counter-main">
            <span class="counter-value">{{ counterStore.count }}</span>
            <span class="counter-status">{{ counterStore.status }}</span>
          </div>

          <div class="counter-derived">
            <p>
              Dobro: <strong>{{ counterStore.doubleCount }}</strong>
            </p>
            <p>
              É par: <strong>{{ counterStore.isEven ? 'Sim' : 'Não' }}</strong>
            </p>
            <p>
              É positivo: <strong>{{ counterStore.isPositive ? 'Sim' : 'Não' }}</strong>
            </p>
          </div>
        </div>

        <div class="counter-actions">
          <button @click="counterStore.increment()">+1</button>
          <button @click="counterStore.decrement()">-1</button>
          <button @click="counterStore.incrementBy(5)">+5</button>
          <button @click="counterStore.reset()">Reset</button>
          <input type="number" v-model.number="customValue" placeholder="Valor customizado" />
          <button @click="counterStore.setCount(customValue)">Definir</button>
        </div>

        <div class="counter-history">
          <h4>📜 Histórico</h4>
          <div class="history-list">
            <div v-for="(entry, index) in counterStore.history" :key="index" class="history-item">
              <span class="history-action">{{ entry.action }}</span>
              <span class="history-value">{{ entry.value }}</span>
              <span class="history-time">{{ formatTime(entry.timestamp) }}</span>
            </div>
          </div>
          <button @click="counterStore.clearHistory()">Limpar Histórico</button>
        </div>
      </div>
    </section>

    <!-- User Store Demo -->
    <section class="store-section">
      <h3>👥 User Store</h3>
      <div class="store-content">
        <div class="user-stats">
          <div class="stat-card">
            <span class="stat-number">{{ userStore.userCount }}</span>
            <span class="stat-label">Total de Usuários</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">{{ userStore.activeUsers.length }}</span>
            <span class="stat-label">Usuários Ativos</span>
          </div>
          <div class="stat-card">
            <span class="stat-number">{{ userStore.adminUsers.length }}</span>
            <span class="stat-label">Administradores</span>
          </div>
        </div>

        <div class="auth-section">
          <h4>🔐 Autenticação</h4>
          <div v-if="!userStore.isLoggedIn" class="login-form">
            <input v-model="loginEmail" type="email" placeholder="Email" />
            <input v-model="loginPassword" type="password" placeholder="Senha (use: password123)" />
            <button @click="handleLogin" :disabled="userStore.loading">
              {{ userStore.loading ? 'Fazendo login...' : 'Login' }}
            </button>
            <p class="hint">Dica: Use joao@email.com com senha 'password123'</p>
          </div>

          <div v-else class="user-profile">
            <h4>👤 Usuário Logado</h4>
            <p><strong>Nome:</strong> {{ userStore.currentUser?.name }}</p>
            <p><strong>Email:</strong> {{ userStore.currentUser?.email }}</p>
            <p><strong>Role:</strong> {{ userStore.currentUser?.role }}</p>
            <p><strong>É Admin:</strong> {{ userStore.isAdmin ? 'Sim' : 'Não' }}</p>
            <button @click="userStore.logout()">Logout</button>
          </div>
        </div>

        <div class="users-list">
          <h4>📋 Lista de Usuários</h4>
          <button @click="userStore.loadUsers()" :disabled="userStore.loading">
            {{ userStore.loading ? 'Carregando...' : 'Carregar Usuários' }}
          </button>

          <div v-if="userStore.error" class="error-message">
            {{ userStore.error }}
            <button @click="userStore.clearError()">Fechar</button>
          </div>

          <div class="users-grid">
            <div
              v-for="user in userStore.users"
              :key="user.id"
              class="user-card"
              :class="{ 'current-user': user.id === userStore.currentUser?.id }"
            >
              <h5>{{ user.name }}</h5>
              <p>{{ user.email }}</p>
              <span class="user-role">{{ user.role }}</span>
              <span class="user-status" :class="{ active: user.isActive }">
                {{ user.isActive ? 'Ativo' : 'Inativo' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Settings Store Demo -->
    <section class="store-section">
      <h3>⚙️ Settings Store</h3>
      <div class="store-content">
        <div class="settings-grid">
          <div class="setting-group">
            <label>Tema:</label>
            <select :value="settingsStore.settings.theme" @change="updateTheme">
              <option value="light">Claro</option>
              <option value="dark">Escuro</option>
              <option value="auto">Automático</option>
            </select>
            <span class="setting-info">Atual: {{ settingsStore.themeClass }}</span>
          </div>

          <div class="setting-group">
            <label>Idioma:</label>
            <select :value="settingsStore.settings.language" @change="updateLanguage">
              <option value="pt-br">Português (BR)</option>
              <option value="en">English</option>
              <option value="es">Español</option>
            </select>
            <span class="setting-info">{{ settingsStore.currentLanguageLabel }}</span>
          </div>

          <div class="setting-group">
            <label>
              <input
                type="checkbox"
                :checked="settingsStore.settings.notifications"
                @change="settingsStore.toggleNotifications()"
              />
              Notificações
            </label>
          </div>

          <div class="setting-group">
            <label>
              <input
                type="checkbox"
                :checked="settingsStore.settings.autoSave"
                @change="settingsStore.toggleAutoSave()"
              />
              Auto-salvar
            </label>
          </div>

          <div class="setting-group">
            <label>Itens por página:</label>
            <input
              type="range"
              min="5"
              max="50"
              :value="settingsStore.settings.pageSize"
              @input="updatePageSize"
            />
            <span class="setting-info">{{ settingsStore.settings.pageSize }}</span>
          </div>
        </div>

        <div class="settings-actions">
          <button @click="settingsStore.resetSettings()">Reset Configurações</button>
          <button @click="exportSettings">Exportar</button>
          <button @click="showImportDialog = true">Importar</button>
        </div>

        <!-- Import Dialog -->
        <div v-if="showImportDialog" class="import-dialog">
          <textarea v-model="importText" placeholder="Cole aqui as configurações JSON"></textarea>
          <div class="dialog-actions">
            <button @click="importSettings">Importar</button>
            <button @click="showImportDialog = false">Cancelar</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Store Communication Demo -->
    <section class="store-section">
      <h3>🔄 Comunicação Entre Stores</h3>
      <div class="store-content">
        <div class="communication-demo">
          <p>Exemplo de como diferentes stores podem interagir entre si:</p>

          <div class="interaction-example">
            <h4>💡 Exemplo de Interação</h4>
            <p>Quando um usuário admin faz login, algumas configurações especiais são aplicadas:</p>

            <button @click="simulateAdminLogin">Simular Login Admin</button>

            <div class="interaction-result">
              <p><strong>Status:</strong> {{ interactionStatus }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparison with React -->
    <section class="store-section comparison">
      <h3>⚖️ Pinia vs React State Management</h3>
      <div class="comparison-grid">
        <div class="comparison-card pinia">
          <h4>🗃️ Pinia (Vue)</h4>
          <pre><code>// Definir store
export const useUserStore = defineStore('user', () => {
  const users = ref([])
  const loading = ref(false)
  
  async function loadUsers() {
    loading.value = true
    // API call
    loading.value = false
  }
  
  return { users, loading, loadUsers }
})

// Usar no componente
const userStore = useUserStore()
userStore.loadUsers()</code></pre>
        </div>

        <div class="comparison-card react">
          <h4>⚛️ Redux/Zustand (React)</h4>
          <pre><code>// Redux
const userSlice = createSlice({
  name: 'user',
  initialState: { users: [], loading: false },
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload
    }
  }
})

// Zustand
const useUserStore = create((set) => ({
  users: [],
  loading: false,
  loadUsers: async () => {
    set({ loading: true })
    // API call
    set({ loading: false })
  }
}))</code></pre>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCounterStore } from '../stores/counter'
import { useUserStore } from '../stores/user'
import { useSettingsStore } from '../stores/settings'

// Stores
const counterStore = useCounterStore()
const userStore = useUserStore()
const settingsStore = useSettingsStore()

// Local state
const customValue = ref(10)
const loginEmail = ref('joao@email.com')
const loginPassword = ref('password123')
const showImportDialog = ref(false)
const importText = ref('')
const interactionStatus = ref('Aguardando interação...')

// Lifecycle
onMounted(() => {
  settingsStore.loadFromLocalStorage()
  settingsStore.initThemeListener()
})

// Methods
async function handleLogin() {
  try {
    await userStore.login(loginEmail.value, loginPassword.value)
    loginPassword.value = '' // Limpar senha
  } catch (error) {
    console.error('Erro no login:', error)
  }
}

function updateTheme(event: Event) {
  const target = event.target as HTMLSelectElement
  settingsStore.updateTheme(target.value as any)
}

function updateLanguage(event: Event) {
  const target = event.target as HTMLSelectElement
  settingsStore.updateLanguage(target.value as any)
}

function updatePageSize(event: Event) {
  const target = event.target as HTMLInputElement
  settingsStore.updatePageSize(parseInt(target.value))
}

function exportSettings() {
  const settings = settingsStore.exportSettings()
  navigator.clipboard.writeText(settings).then(() => {
    alert('Configurações copiadas para a área de transferência!')
  })
}

function importSettings() {
  if (settingsStore.importSettings(importText.value)) {
    alert('Configurações importadas com sucesso!')
    showImportDialog.value = false
    importText.value = ''
  } else {
    alert('Erro ao importar configurações. Verifique o formato JSON.')
  }
}

async function simulateAdminLogin() {
  interactionStatus.value = 'Iniciando login admin...'

  try {
    // 1. Fazer login como admin
    await userStore.login('joao@email.com', 'password123')
    interactionStatus.value = 'Login realizado com sucesso!'

    // 2. Se for admin, aplicar configurações especiais
    if (userStore.isAdmin) {
      settingsStore.updatePageSize(25) // Mais itens por página para admins
      counterStore.incrementBy(100) // Bonus de contador para admin
      interactionStatus.value = 'Configurações especiais aplicadas para admin!'
    }
  } catch (error) {
    interactionStatus.value = 'Erro no login: ' + (error as Error).message
  }
}

function formatTime(timestamp: Date) {
  return timestamp.toLocaleTimeString()
}
</script>

<style scoped>
.pinia-demo {
  padding: 1rem;
  max-width: 1200px;
  margin: 0 auto;
}

.pinia-demo h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.pinia-demo > p {
  color: #666;
  margin-bottom: 2rem;
}

.store-section {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #42b883;
}

.store-section h3 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.store-content {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Counter Store Styles */
.counter-display {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 2rem;
  align-items: center;
}

.counter-main {
  text-align: center;
}

.counter-value {
  display: block;
  font-size: 3rem;
  font-weight: bold;
  color: #42b883;
}

.counter-status {
  display: block;
  font-size: 1.2rem;
  color: #666;
  text-transform: capitalize;
}

.counter-derived {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.counter-derived p {
  margin: 0.5rem 0;
}

.counter-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
}

.counter-actions input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  width: 150px;
}

.counter-history {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.counter-history h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.history-list {
  max-height: 200px;
  overflow-y: auto;
  margin-bottom: 1rem;
}

.history-item {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 1rem;
  padding: 0.5rem;
  background: white;
  border-radius: 4px;
  margin-bottom: 0.25rem;
  font-family: monospace;
  font-size: 0.85rem;
}

.history-action {
  color: #2196f3;
}

.history-value {
  color: #4caf50;
  font-weight: bold;
}

.history-time {
  color: #666;
}

/* User Store Styles */
.user-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.stat-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 6px;
  text-align: center;
  border: 1px solid #e0e0e0;
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: bold;
  color: #42b883;
}

.stat-label {
  display: block;
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.25rem;
}

.auth-section {
  background: #e3f2fd;
  padding: 1.5rem;
  border-radius: 6px;
  border-left: 4px solid #2196f3;
}

.auth-section h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.login-form {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
}

.login-form input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  min-width: 150px;
}

.hint {
  color: #666;
  font-size: 0.85rem;
  font-style: italic;
  margin: 0;
}

.user-profile {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.user-profile p {
  margin: 0.5rem 0;
}

.error-message {
  background: #ffebee;
  color: #d32f2f;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #f8bbd9;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.user-card {
  background: white;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
  transition: transform 0.2s ease;
}

.user-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.user-card.current-user {
  border-color: #42b883;
  background: #e8f5e8;
}

.user-card h5 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.user-card p {
  margin: 0 0 0.5rem 0;
  color: #666;
  font-size: 0.9rem;
}

.user-role {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 500;
}

.user-status {
  display: block;
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #f44336;
}

.user-status.active {
  color: #4caf50;
}

/* Settings Store Styles */
.settings-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.setting-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.setting-group label {
  font-weight: 600;
  color: #555;
}

.setting-group select,
.setting-group input[type='range'] {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.setting-info {
  font-size: 0.85rem;
  color: #666;
}

.settings-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.import-dialog {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.import-dialog textarea {
  width: 100%;
  height: 100px;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  resize: vertical;
  font-family: monospace;
}

.dialog-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

/* Communication Demo */
.communication-demo {
  background: #fff3e0;
  padding: 1.5rem;
  border-radius: 6px;
  border-left: 4px solid #ff9800;
}

.interaction-example {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.interaction-example h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.interaction-result {
  margin-top: 1rem;
  padding: 0.5rem;
  background: #f8f9fa;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

/* Comparison Section */
.store-section.comparison {
  border-left-color: #9c27b0;
}

.comparison-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

.comparison-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 6px;
  border: 1px solid #e0e0e0;
}

.comparison-card.pinia {
  border-left: 4px solid #42b883;
}

.comparison-card.react {
  border-left: 4px solid #61dafb;
}

.comparison-card h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.comparison-card pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0;
}

.comparison-card code {
  font-size: 0.8rem;
  line-height: 1.4;
}

/* Common button styles */
button {
  background: #42b883;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover:not(:disabled) {
  background: #369870;
}

button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

/* Responsive */
@media (max-width: 768px) {
  .pinia-demo {
    padding: 1rem;
  }

  .counter-display {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .comparison-grid {
    grid-template-columns: 1fr;
  }

  .settings-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<template>
  <div class="admin-view">
    <h2>🛡️ Painel Administrativo</h2>
    <p>Esta página é protegida por route guard</p>

    <div class="auth-status">
      <h3>👤 Status da Autenticação</h3>
      <div class="auth-info">
        <p><strong>Usuário:</strong> {{ authStore.user?.name || 'Não autenticado' }}</p>
        <p><strong>Role:</strong> {{ authStore.user?.role || 'N/A' }}</p>
        <p><strong>Autenticado:</strong> {{ authStore.isAuthenticated ? 'Sim' : 'Não' }}</p>
        <p><strong>É Admin:</strong> {{ authStore.isAdmin ? 'Sim' : 'Não' }}</p>
      </div>

      <div class="auth-actions">
        <button v-if="!authStore.isAuthenticated" @click="login" class="btn-login">
          🔐 Fazer Login como Admin
        </button>
        <button v-if="!authStore.isAuthenticated" @click="loginAsUser" class="btn-login">
          👤 Fazer Login como User
        </button>
        <button v-if="authStore.isAuthenticated" @click="logout" class="btn-logout">
          🚪 Logout
        </button>
      </div>
    </div>

    <div v-if="authStore.isAdmin" class="admin-content">
      <h3>⚙️ Funcionalidades Administrativas</h3>

      <div class="admin-sections">
        <div class="admin-section">
          <h4>📊 Dashboard</h4>
          <div class="stats-grid">
            <div class="stat-card">
              <span class="stat-number">1,247</span>
              <span class="stat-label">Usuários</span>
            </div>
            <div class="stat-card">
              <span class="stat-number">89</span>
              <span class="stat-label">Produtos</span>
            </div>
            <div class="stat-card">
              <span class="stat-number">2,156</span>
              <span class="stat-label">Vendas</span>
            </div>
          </div>
        </div>

        <div class="admin-section">
          <h4>👥 Gerenciamento de Usuários</h4>
          <div class="admin-actions">
            <button>Criar Usuário</button>
            <button>Listar Todos</button>
            <button>Exportar Dados</button>
          </div>
        </div>

        <div class="admin-section">
          <h4>🛍️ Gerenciamento de Produtos</h4>
          <div class="admin-actions">
            <button>Adicionar Produto</button>
            <button>Gerenciar Estoque</button>
            <button>Relatórios</button>
          </div>
        </div>

        <div class="admin-section">
          <h4>⚙️ Configurações do Sistema</h4>
          <div class="admin-actions">
            <button>Configurações Gerais</button>
            <button>Backup</button>
            <button>Logs do Sistema</button>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="authStore.isAuthenticated" class="access-denied">
      <h3>🚫 Acesso Negado</h3>
      <p>Você não tem permissões de administrador para acessar esta página.</p>
      <p>
        Role atual: <strong>{{ authStore.user?.role }}</strong>
      </p>
    </div>

    <div class="route-guard-info">
      <h3>🛡️ Como Funciona o Route Guard</h3>
      <div class="info-sections">
        <div class="info-section">
          <h4>beforeEnter Guard</h4>
          <pre><code>beforeEnter: (to, from) => {
  if (!authStore.isAuthenticated) {
    return '/login'
  }
  if (!authStore.isAdmin) {
    return { name: 'access-denied' }
  }
  return true
}</code></pre>
        </div>

        <div class="info-section">
          <h4>Global Guards</h4>
          <pre><code>router.beforeEach((to, from) => {
  // Verificação global de autenticação
  const requiresAuth = to.meta.requiresAuth
  if (requiresAuth && !authStore.isAuthenticated) {
    return '/login'
  }
})</code></pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Mock auth store - em um app real seria Pinia
const authStore = ref({
  isAuthenticated: false,
  user: null as { name: string; role: string } | null,
  isAdmin: false,
})

function login() {
  authStore.value = {
    isAuthenticated: true,
    user: { name: 'Admin Silva', role: 'admin' },
    isAdmin: true,
  }
}

function loginAsUser() {
  authStore.value = {
    isAuthenticated: true,
    user: { name: 'João User', role: 'user' },
    isAdmin: false,
  }
}

function logout() {
  authStore.value = {
    isAuthenticated: false,
    user: null,
    isAdmin: false,
  }
}
</script>

<style scoped>
.admin-view {
  padding: 1rem;
}

.admin-view h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.admin-view p {
  color: #666;
  margin-bottom: 2rem;
}

.auth-status {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #17a2b8;
}

.auth-status h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.auth-info {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  border: 1px solid #e0e0e0;
}

.auth-info p {
  margin: 0.25rem 0;
  font-family: monospace;
}

.auth-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-login {
  background: #4caf50;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-login:hover {
  background: #45a049;
}

.btn-logout {
  background: #f44336;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-logout:hover {
  background: #d32f2f;
}

.admin-content {
  background: #e8f5e8;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #4caf50;
}

.admin-content h3 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.admin-sections {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.admin-section {
  background: white;
  border-radius: 6px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.admin-section h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat-card {
  text-align: center;
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.stat-number {
  display: block;
  font-size: 1.5rem;
  font-weight: bold;
  color: #4caf50;
}

.stat-label {
  display: block;
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.25rem;
}

.admin-actions {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.admin-actions button {
  background: #2196f3;
  color: white;
  border: none;
  padding: 0.75rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
  text-align: left;
}

.admin-actions button:hover {
  background: #1976d2;
}

.access-denied {
  background: #ffebee;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #f44336;
  text-align: center;
}

.access-denied h3 {
  color: #d32f2f;
  margin: 0 0 1rem 0;
}

.access-denied p {
  color: #666;
  margin: 0.5rem 0;
}

.route-guard-info {
  background: #fff3e0;
  border-radius: 8px;
  padding: 1.5rem;
  border-left: 4px solid #ff9800;
}

.route-guard-info h3 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
}

.info-sections {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 1.5rem;
}

.info-section {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.info-section h4 {
  margin: 0 0 0.5rem 0;
  color: #ff9800;
}

.info-section pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 0;
}

.info-section code {
  font-size: 0.85rem;
  line-height: 1.4;
}
</style>

<template>
  <div class="user-detail">
    <h3>👤 Detalhes do Usuário</h3>

    <div v-if="loading" class="loading">Carregando usuário...</div>

    <div v-else-if="user" class="user-content">
      <div class="user-header">
        <div class="user-avatar-large">{{ user.name.charAt(0) }}</div>
        <div class="user-basic-info">
          <h2>{{ user.name }}</h2>
          <p>{{ user.email }}</p>
          <span class="role-badge">{{ user.role }}</span>
        </div>
      </div>

      <div class="user-details">
        <div class="detail-section">
          <h4>📊 Informações</h4>
          <div class="detail-grid">
            <div class="detail-item">
              <label>ID:</label>
              <span>{{ user.id }}</span>
            </div>
            <div class="detail-item">
              <label>Nome:</label>
              <span>{{ user.name }}</span>
            </div>
            <div class="detail-item">
              <label>Email:</label>
              <span>{{ user.email }}</span>
            </div>
            <div class="detail-item">
              <label>Função:</label>
              <span>{{ user.role }}</span>
            </div>
            <div class="detail-item">
              <label>Data de Criação:</label>
              <span>{{ user.createdAt }}</span>
            </div>
            <div class="detail-item">
              <label>Status:</label>
              <span class="status-active">{{ user.status }}</span>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h4>🔗 Route Params Demo</h4>
          <div class="route-params">
            <p><strong>URL ID:</strong> {{ $route.params.id }}</p>
            <p><strong>Query Params:</strong> {{ JSON.stringify($route.query) }}</p>
          </div>
        </div>
      </div>

      <div class="actions">
        <button @click="editUser" class="btn-primary">Editar</button>
        <button @click="deleteUser" class="btn-danger">Excluir</button>
        <button @click="goBack" class="btn-secondary">Voltar</button>
      </div>
    </div>

    <div v-else class="error">❌ Usuário não encontrado</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface User {
  id: number
  name: string
  email: string
  role: string
  createdAt: string
  status: string
}

const route = useRoute()
const router = useRouter()

const loading = ref(true)
const user = ref<User | null>(null)

// Mock users database
const mockUsers: User[] = [
  {
    id: 1,
    name: 'João Silva',
    email: 'joao@email.com',
    role: 'Admin',
    createdAt: '2023-01-15',
    status: 'Ativo',
  },
  {
    id: 2,
    name: 'Maria Santos',
    email: 'maria@email.com',
    role: 'User',
    createdAt: '2023-02-20',
    status: 'Ativo',
  },
  {
    id: 3,
    name: 'Pedro Costa',
    email: 'pedro@email.com',
    role: 'Moderator',
    createdAt: '2023-03-10',
    status: 'Ativo',
  },
  {
    id: 4,
    name: 'Ana Oliveira',
    email: 'ana@email.com',
    role: 'User',
    createdAt: '2023-04-05',
    status: 'Inativo',
  },
  {
    id: 5,
    name: 'Carlos Lima',
    email: 'carlos@email.com',
    role: 'Admin',
    createdAt: '2023-05-12',
    status: 'Ativo',
  },
]

async function loadUser(userId: string) {
  loading.value = true

  // Simular API call
  await new Promise((resolve) => setTimeout(resolve, 500))

  const foundUser = mockUsers.find((u) => u.id === parseInt(userId))
  user.value = foundUser || null
  loading.value = false
}

function editUser() {
  alert(`Editando usuário: ${user.value?.name}`)
}

function deleteUser() {
  if (confirm(`Tem certeza que deseja excluir ${user.value?.name}?`)) {
    alert('Usuário excluído!')
    router.push('/routing/users')
  }
}

function goBack() {
  router.go(-1)
}

// Carregar usuário quando o componente monta
onMounted(() => {
  if (route.params.id) {
    loadUser(route.params.id as string)
  }
})

// Recarregar usuário quando o parâmetro da rota muda
watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      loadUser(newId as string)
    }
  },
)
</script>

<style scoped>
.user-detail {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.user-detail h3 {
  margin: 0 0 1.5rem 0;
  color: #2c3e50;
  border-bottom: 2px solid #42b883;
  padding-bottom: 0.5rem;
}

.loading {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.error {
  text-align: center;
  padding: 2rem;
  color: #d32f2f;
  background: #ffebee;
  border-radius: 4px;
}

.user-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e0e0e0;
}

.user-avatar-large {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #42b883;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 2rem;
}

.user-basic-info h2 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.user-basic-info p {
  margin: 0 0 0.5rem 0;
  color: #666;
}

.role-badge {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.75rem;
  border-radius: 16px;
  font-size: 0.85rem;
  font-weight: 500;
}

.user-details {
  margin-bottom: 2rem;
}

.detail-section {
  background: #f8f9fa;
  border-radius: 6px;
  padding: 1.5rem;
  margin-bottom: 1rem;
}

.detail-section h4 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.detail-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.detail-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 0.75rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.detail-item label {
  font-weight: 600;
  color: #555;
}

.status-active {
  color: #4caf50;
  font-weight: 600;
}

.route-params {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
  font-family: monospace;
}

.actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-primary {
  background: #2196f3;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-primary:hover {
  background: #1976d2;
}

.btn-danger {
  background: #f44336;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-danger:hover {
  background: #d32f2f;
}

.btn-secondary {
  background: #9e9e9e;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-secondary:hover {
  background: #757575;
}
</style>

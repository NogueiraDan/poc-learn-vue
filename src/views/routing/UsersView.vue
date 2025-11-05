<template>
  <div class="users-view">
    <h2>👥 Gerenciamento de Usuários</h2>
    <p>Demonstra rotas com parâmetros e rotas aninhadas</p>

    <!-- Lista de usuários -->
    <div class="users-section">
      <h3>Lista de Usuários</h3>
      <div class="users-grid">
        <div v-for="user in users" :key="user.id" class="user-card" @click="viewUser(user.id)">
          <div class="user-avatar">{{ user.name.charAt(0) }}</div>
          <div class="user-info">
            <h4>{{ user.name }}</h4>
            <p>{{ user.email }}</p>
            <span class="user-role">{{ user.role }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- RouterView para rotas filhas -->
    <div v-if="$route.params.id" class="user-detail-section">
      <RouterView />
    </div>

    <!-- Navegação rápida -->
    <div class="quick-nav">
      <h3>🚀 Navegação Rápida</h3>
      <div class="nav-buttons">
        <RouterLink
          v-for="user in users.slice(0, 3)"
          :key="user.id"
          :to="`/routing/users/${user.id}`"
          class="quick-nav-btn"
        >
          Ver {{ user.name }}
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'

interface User {
  id: number
  name: string
  email: string
  role: string
}

const router = useRouter()

const users = ref<User[]>([
  { id: 1, name: 'João Silva', email: 'joao@email.com', role: 'Admin' },
  { id: 2, name: 'Maria Santos', email: 'maria@email.com', role: 'User' },
  { id: 3, name: 'Pedro Costa', email: 'pedro@email.com', role: 'Moderator' },
  { id: 4, name: 'Ana Oliveira', email: 'ana@email.com', role: 'User' },
  { id: 5, name: 'Carlos Lima', email: 'carlos@email.com', role: 'Admin' },
])

function viewUser(userId: number) {
  router.push(`/routing/users/${userId}`)
}
</script>

<style scoped>
.users-view {
  padding: 1rem;
}

.users-view h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.users-view p {
  color: #666;
  margin-bottom: 2rem;
}

.users-section {
  margin-bottom: 2rem;
}

.users-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
}

.user-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-card:hover {
  border-color: #42b883;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.user-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #42b883;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
}

.user-info {
  flex: 1;
}

.user-info h4 {
  margin: 0 0 0.25rem 0;
  color: #2c3e50;
}

.user-info p {
  margin: 0 0 0.5rem 0;
  color: #666;
  font-size: 0.9rem;
}

.user-role {
  background: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
}

.user-detail-section {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 2rem 0;
  border-left: 4px solid #ff9800;
}

.quick-nav {
  background: #e8f5e8;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #4caf50;
}

.quick-nav h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.nav-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.quick-nav-btn {
  background: #4caf50;
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: background-color 0.2s;
}

.quick-nav-btn:hover {
  background: #45a049;
}

.quick-nav-btn.router-link-active {
  background: #2e7d32;
}
</style>

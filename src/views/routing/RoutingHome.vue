<template>
  <div class="routing-home">
    <h2>🏠 Home do Routing</h2>
    <p>Esta é a página inicial do sistema de rotas.</p>

    <div class="features-grid">
      <div class="feature-card">
        <h3>🔗 Navigation</h3>
        <p>Use RouterLink para navegação declarativa ou router.push() programática</p>
        <div class="code-example">
          <code>&lt;RouterLink to="/path"&gt;Link&lt;/RouterLink&gt;</code>
          <br />
          <code>router.push('/path')</code>
        </div>
      </div>

      <div class="feature-card">
        <h3>📁 Nested Routes</h3>
        <p>Rotas aninhadas permitem layouts hierárquicos</p>
        <div class="code-example">
          <code>children: [{ path: 'child', component: Child }]</code>
        </div>
      </div>

      <div class="feature-card">
        <h3>🛡️ Route Guards</h3>
        <p>Controle de acesso com beforeEnter, beforeRouteEnter, etc.</p>
        <div class="code-example">
          <code>beforeEnter: (to, from) => { /* check auth */ }</code>
        </div>
      </div>

      <div class="feature-card">
        <h3>⚡ Lazy Loading</h3>
        <p>Carregamento sob demanda para melhor performance</p>
        <div class="code-example">
          <code>component: () => import('./Component.vue')</code>
        </div>
      </div>
    </div>

    <div class="navigation-demo">
      <h3>🎯 Navegação Programática</h3>
      <div class="button-group">
        <button @click="navigateToUsers">Ir para Usuários</button>
        <button @click="navigateToUserDetail">Ver Usuário Específico</button>
        <button @click="navigateWithQuery">Navegar com Query</button>
        <button @click="goBack">Voltar</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function navigateToUsers() {
  router.push('/routing/users')
}

function navigateToUserDetail() {
  router.push('/routing/users/123')
}

function navigateWithQuery() {
  router.push({
    path: '/routing/products',
    query: {
      category: 'electronics',
      sort: 'price',
      page: '1',
    },
  })
}

function goBack() {
  router.go(-1)
}
</script>

<style scoped>
.routing-home {
  padding: 1rem;
}

.routing-home h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin: 2rem 0;
}

.feature-card {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #42b883;
}

.feature-card h3 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.feature-card p {
  color: #666;
  margin: 0 0 1rem 0;
}

.code-example {
  background: #2d3748;
  color: #e2e8f0;
  padding: 0.75rem;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  overflow-x: auto;
}

.navigation-demo {
  background: #e3f2fd;
  padding: 1.5rem;
  border-radius: 8px;
  margin-top: 2rem;
}

.navigation-demo h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.button-group {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

button {
  background: #2196f3;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background: #1976d2;
}
</style>

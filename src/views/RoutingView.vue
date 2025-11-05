<template>
  <div class="routing-demo">
    <header class="demo-header">
      <h1>🧭 Vue Router Demo</h1>
      <p>Navegação, rotas aninhadas, guards e lazy loading</p>
    </header>

    <nav class="demo-nav">
      <RouterLink to="/routing" class="nav-link" active-class="active"> Home Routing </RouterLink>
      <RouterLink to="/routing/users" class="nav-link" active-class="active"> Usuários </RouterLink>
      <RouterLink to="/routing/products" class="nav-link" active-class="active">
        Produtos
      </RouterLink>
      <RouterLink to="/routing/admin" class="nav-link" active-class="active">
        Admin (Guard)
      </RouterLink>
      <RouterLink to="/routing/lazy" class="nav-link" active-class="active">
        Lazy Component
      </RouterLink>
    </nav>

    <main class="demo-content">
      <!-- RouterView renderiza o componente da rota atual -->
      <RouterView v-slot="{ Component, route }">
        <!-- Transition para animações entre rotas -->
        <Transition name="fade" mode="out-in">
          <div :key="route.path" class="route-content">
            <component :is="Component" />
          </div>
        </Transition>
      </RouterView>
    </main>

    <!-- Informações da rota atual -->
    <aside class="route-info">
      <h3>📍 Informações da Rota</h3>
      <div class="info-item"><strong>Path:</strong> {{ $route.path }}</div>
      <div class="info-item"><strong>Name:</strong> {{ $route.name }}</div>
      <div class="info-item">
        <strong>Params:</strong> {{ JSON.stringify($route.params, null, 2) }}
      </div>
      <div class="info-item">
        <strong>Query:</strong> {{ JSON.stringify($route.query, null, 2) }}
      </div>
    </aside>
  </div>
</template>

<script setup lang="ts">
import { RouterView, RouterLink } from 'vue-router'
</script>

<style scoped>
.routing-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.demo-header {
  text-align: center;
  margin-bottom: 2rem;
}

.demo-header h1 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.demo-header p {
  color: #666;
  font-size: 1.1rem;
}

.demo-nav {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.nav-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: #f5f5f5;
  color: #333;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.nav-link:hover {
  background: #e0e0e0;
  transform: translateY(-2px);
}

.nav-link.active {
  background: #42b883;
  color: white;
  border-color: #369870;
}

.demo-content {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  margin-bottom: 2rem;
  min-height: 400px;
}

.route-content {
  width: 100%;
}

.route-info {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  border-left: 4px solid #17a2b8;
}

.route-info h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.info-item {
  margin: 0.5rem 0;
  font-family: monospace;
  background: white;
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

.info-item strong {
  color: #17a2b8;
}

/* Animações de transição */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Responsive */
@media (max-width: 768px) {
  .routing-demo {
    padding: 1rem;
  }

  .demo-nav {
    flex-direction: column;
    align-items: center;
  }

  .nav-link {
    display: block;
    text-align: center;
    width: 200px;
  }
}
</style>

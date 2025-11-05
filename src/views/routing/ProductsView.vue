<template>
  <div class="products-view">
    <h2>🛍️ Catálogo de Produtos</h2>
    <p>Demonstra query parameters e filtros reativos</p>

    <!-- Filtros -->
    <div class="filters-section">
      <h3>🔍 Filtros</h3>
      <div class="filters-grid">
        <div class="filter-group">
          <label>Categoria:</label>
          <select v-model="filters.category" @change="updateURL">
            <option value="">Todas</option>
            <option value="electronics">Eletrônicos</option>
            <option value="clothing">Roupas</option>
            <option value="books">Livros</option>
            <option value="home">Casa</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Ordenar por:</label>
          <select v-model="filters.sort" @change="updateURL">
            <option value="name">Nome</option>
            <option value="price">Preço</option>
            <option value="rating">Avaliação</option>
          </select>
        </div>

        <div class="filter-group">
          <label>Preço máximo:</label>
          <input
            type="range"
            v-model="filters.maxPrice"
            min="0"
            max="1000"
            step="50"
            @input="updateURL"
          />
          <span>R$ {{ filters.maxPrice }}</span>
        </div>

        <div class="filter-group">
          <label>Página:</label>
          <input type="number" v-model="filters.page" min="1" max="10" @input="updateURL" />
        </div>
      </div>

      <div class="filter-actions">
        <button @click="clearFilters">Limpar Filtros</button>
        <button @click="applyRandomFilters">Filtros Aleatórios</button>
      </div>
    </div>

    <!-- URL atual -->
    <div class="url-display">
      <h4>🔗 URL Atual:</h4>
      <code>{{ currentURL }}</code>
    </div>

    <!-- Lista de produtos -->
    <div class="products-section">
      <h3>📦 Produtos ({{ filteredProducts.length }} encontrados)</h3>
      <div class="products-grid">
        <div v-for="product in paginatedProducts" :key="product.id" class="product-card">
          <div class="product-image">{{ product.emoji }}</div>
          <div class="product-info">
            <h4>{{ product.name }}</h4>
            <p class="product-category">{{ product.category }}</p>
            <p class="product-price">R$ {{ product.price }}</p>
            <div class="product-rating">
              <span v-for="star in 5" :key="star" class="star">
                {{ star <= product.rating ? '⭐' : '☆' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Paginação -->
      <div class="pagination">
        <button
          v-for="page in totalPages"
          :key="page"
          @click="goToPage(page)"
          :class="{ active: page === filters.page }"
          class="page-btn"
        >
          {{ page }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface Product {
  id: number
  name: string
  category: string
  price: number
  rating: number
  emoji: string
}

interface Filters {
  category: string
  sort: string
  maxPrice: number
  page: number
}

const route = useRoute()
const router = useRouter()

const filters = ref<Filters>({
  category: '',
  sort: 'name',
  maxPrice: 1000,
  page: 1,
})

const products = ref<Product[]>([
  { id: 1, name: 'iPhone 14', category: 'electronics', price: 800, rating: 5, emoji: '📱' },
  { id: 2, name: 'Samsung Galaxy', category: 'electronics', price: 700, rating: 4, emoji: '📱' },
  { id: 3, name: 'Camiseta', category: 'clothing', price: 50, rating: 3, emoji: '👕' },
  { id: 4, name: 'Jeans', category: 'clothing', price: 120, rating: 4, emoji: '👖' },
  { id: 5, name: 'Vue.js Guide', category: 'books', price: 45, rating: 5, emoji: '📚' },
  { id: 6, name: 'React Cookbook', category: 'books', price: 60, rating: 4, emoji: '📚' },
  { id: 7, name: 'Mesa de Escritório', category: 'home', price: 300, rating: 4, emoji: '🪑' },
  { id: 8, name: 'Cadeira Gamer', category: 'home', price: 450, rating: 5, emoji: '🪑' },
  { id: 9, name: 'Notebook Dell', category: 'electronics', price: 950, rating: 4, emoji: '💻' },
  { id: 10, name: 'Tênis Esportivo', category: 'clothing', price: 180, rating: 4, emoji: '👟' },
  { id: 11, name: 'JavaScript Definitive', category: 'books', price: 80, rating: 5, emoji: '📖' },
  { id: 12, name: 'Luminária LED', category: 'home', price: 75, rating: 3, emoji: '💡' },
])

// Computed properties
const filteredProducts = computed(() => {
  let result = products.value

  // Filtrar por categoria
  if (filters.value.category) {
    result = result.filter((p) => p.category === filters.value.category)
  }

  // Filtrar por preço
  result = result.filter((p) => p.price <= filters.value.maxPrice)

  // Ordenar
  result.sort((a, b) => {
    switch (filters.value.sort) {
      case 'price':
        return a.price - b.price
      case 'rating':
        return b.rating - a.rating
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return result
})

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / 6))

const paginatedProducts = computed(() => {
  const start = (filters.value.page - 1) * 6
  const end = start + 6
  return filteredProducts.value.slice(start, end)
})

const currentURL = computed(() => {
  const baseURL = window.location.origin + route.path
  const params = new URLSearchParams()

  if (filters.value.category) params.set('category', filters.value.category)
  if (filters.value.sort !== 'name') params.set('sort', filters.value.sort)
  if (filters.value.maxPrice !== 1000) params.set('maxPrice', filters.value.maxPrice.toString())
  if (filters.value.page !== 1) params.set('page', filters.value.page.toString())

  const query = params.toString()
  return query ? `${baseURL}?${query}` : baseURL
})

// Funções
function updateURL() {
  const query: Record<string, string> = {}

  if (filters.value.category) query.category = filters.value.category
  if (filters.value.sort !== 'name') query.sort = filters.value.sort
  if (filters.value.maxPrice !== 1000) query.maxPrice = filters.value.maxPrice.toString()
  if (filters.value.page !== 1) query.page = filters.value.page.toString()

  router.push({ query })
}

function clearFilters() {
  filters.value = {
    category: '',
    sort: 'name',
    maxPrice: 1000,
    page: 1,
  }
  router.push({ query: {} })
}

function applyRandomFilters() {
  const categories = ['', 'electronics', 'clothing', 'books', 'home']
  const sorts = ['name', 'price', 'rating']

  filters.value = {
    category: categories[Math.floor(Math.random() * categories.length)],
    sort: sorts[Math.floor(Math.random() * sorts.length)],
    maxPrice: Math.floor(Math.random() * 10) * 100 + 100,
    page: 1,
  }
  updateURL()
}

function goToPage(page: number) {
  filters.value.page = page
  updateURL()
}

function loadFiltersFromQuery() {
  const query = route.query

  filters.value = {
    category: (query.category as string) || '',
    sort: (query.sort as string) || 'name',
    maxPrice: parseInt(query.maxPrice as string) || 1000,
    page: parseInt(query.page as string) || 1,
  }
}

// Lifecycle
onMounted(() => {
  loadFiltersFromQuery()
})

// Watch para mudanças na query da URL (navegação do browser)
watch(
  () => route.query,
  () => {
    loadFiltersFromQuery()
  },
)
</script>

<style scoped>
.products-view {
  padding: 1rem;
}

.products-view h2 {
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.products-view p {
  color: #666;
  margin-bottom: 2rem;
}

.filters-section {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #2196f3;
}

.filters-section h3 {
  margin: 0 0 1rem 0;
  color: #2c3e50;
}

.filters-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.filter-group label {
  font-weight: 600;
  color: #555;
}

.filter-group select,
.filter-group input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 0.9rem;
}

.filter-actions {
  display: flex;
  gap: 1rem;
}

.filter-actions button {
  background: #2196f3;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.filter-actions button:hover {
  background: #1976d2;
}

.url-display {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 2rem;
  font-family: monospace;
}

.url-display h4 {
  margin: 0 0 0.5rem 0;
  color: #90cdf4;
}

.url-display code {
  color: #68d391;
  word-break: break-all;
}

.products-section h3 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.product-card {
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 1rem;
  transition: transform 0.2s ease;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.product-image {
  font-size: 3rem;
  text-align: center;
  margin-bottom: 1rem;
}

.product-info h4 {
  margin: 0 0 0.5rem 0;
  color: #2c3e50;
}

.product-category {
  color: #666;
  font-size: 0.85rem;
  margin: 0 0 0.5rem 0;
  text-transform: capitalize;
}

.product-price {
  font-size: 1.2rem;
  font-weight: bold;
  color: #4caf50;
  margin: 0 0 0.5rem 0;
}

.product-rating {
  font-size: 0.9rem;
}

.star {
  margin-right: 2px;
}

.pagination {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
}

.page-btn {
  background: #f5f5f5;
  border: 1px solid #ccc;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.page-btn:hover {
  background: #e0e0e0;
}

.page-btn.active {
  background: #42b883;
  color: white;
  border-color: #369870;
}
</style>

<template>
  <div class="card" :class="cardClasses">
    <!-- Header Slot -->
    <header v-if="$slots.header" class="card-header">
      <slot name="header" :title="title" :subtitle="subtitle" />
    </header>

    <!-- Default Content Slot -->
    <main class="card-content">
      <slot :data="slotData" :loading="loading" />
    </main>

    <!-- Actions Slot -->
    <footer v-if="$slots.actions" class="card-actions">
      <slot name="actions" :onSave="handleSave" :onCancel="handleCancel" :disabled="loading" />
    </footer>

    <!-- Conditional Slots -->
    <aside v-if="$slots.sidebar" class="card-sidebar">
      <slot name="sidebar" />
    </aside>

    <!-- Fallback Content quando não há slots -->
    <div v-if="!$slots.default && !loading" class="empty-state">
      <slot name="empty">
        <p>Nenhum conteúdo disponível</p>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

// Props
interface Props {
  title?: string
  subtitle?: string
  variant?: 'default' | 'primary' | 'secondary' | 'danger'
  loading?: boolean
  data?: Record<string, unknown>
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  loading: false,
  data: () => ({}),
})

// Emits
interface Emits {
  (e: 'save', data: unknown): void
  (e: 'cancel'): void
}

const emit = defineEmits<Emits>()

// Estado local
const slotData = ref({
  message: 'Dados passados via scoped slot',
  timestamp: new Date().toISOString(),
  ...props.data,
})

// Computed
const cardClasses = computed(() => [
  `card--${props.variant}`,
  {
    'card--loading': props.loading,
  },
])

// Métodos que são passados para slots
const handleSave = () => {
  emit('save', slotData.value)
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<style scoped>
.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;
}

.card--primary {
  border-left: 4px solid #3498db;
}

.card--secondary {
  border-left: 4px solid #95a5a6;
}

.card--danger {
  border-left: 4px solid #e74c3c;
}

.card--loading {
  opacity: 0.6;
  pointer-events: none;
}

.card-header {
  background: #f8f9fa;
  padding: 1rem 1.5rem;
  border-bottom: 1px solid #e9ecef;
}

.card-content {
  padding: 1.5rem;
}

.card-actions {
  background: #f8f9fa;
  padding: 1rem 1.5rem;
  border-top: 1px solid #e9ecef;
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.card-sidebar {
  background: #f8f9fa;
  padding: 1rem;
  border-left: 1px solid #e9ecef;
}

.empty-state {
  padding: 2rem;
  text-align: center;
  color: #6c757d;
}

.empty-state p {
  margin: 0;
  font-style: italic;
}
</style>

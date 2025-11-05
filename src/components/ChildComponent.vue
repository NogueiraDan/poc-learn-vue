<template>
  <div class="child-component">
    <h3>👶 Componente Filho</h3>
    <p>
      Mensagem recebida do pai: <strong>{{ message }}</strong>
    </p>
    <p>
      Contador do pai: <strong>{{ count }}</strong>
    </p>

    <div class="controls">
      <button @click="sendMessageToParent">Enviar msg para pai</button>
      <button @click="incrementParentCounter">Incrementar contador do pai</button>
      <button @click="sendCustomData">Enviar dados customizados</button>
    </div>

    <!-- Slot - equivalente ao children no React -->
    <div class="slot-demo">
      <h4>📦 Slot Demo (equivalente ao children)</h4>
      <div class="slot-content">
        <slot name="header">
          <p>Header padrão (se não for passado content)</p>
        </slot>
        <slot>
          <p>Conteúdo padrão (slot default)</p>
        </slot>
        <slot name="footer" :data="slotData">
          <p>Footer padrão</p>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Props tipadas (equivalente aos props do React)
interface Props {
  message: string
  count: number
  user?: {
    name: string
    email: string
  }
}

const props = defineProps<Props>()

// Emits tipados (equivalente às funções callback do React)
interface Emits {
  (e: 'update-message', message: string): void
  (e: 'increment'): void
  (e: 'custom-event', data: { type: string; payload: any }): void
}

const emit = defineEmits<Emits>()

// Dados para o slot scoped
const slotData = computed(() => ({
  timestamp: new Date().toLocaleTimeString(),
  count: props.count,
}))

// Funções que emitem eventos para o pai
function sendMessageToParent() {
  emit('update-message', 'Olá do componente filho! 👋')
}

function incrementParentCounter() {
  emit('increment')
}

function sendCustomData() {
  emit('custom-event', {
    type: 'user-action',
    payload: {
      action: 'button-click',
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
    },
  })
}
</script>

<style scoped>
.child-component {
  border: 2px solid #42b883;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1rem 0;
  background: #f9f9f9;
}

.controls {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin: 1rem 0;
}

.slot-demo {
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid #ddd;
}

.slot-content {
  background: white;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #e0e0e0;
}

button {
  background: #42b883;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background: #369870;
}
</style>

<template>
  <div class="parent-component">
    <h2>👨‍👩‍👧 Comunicação Pai-Filho (Props/Emits)</h2>

    <div class="parent-state">
      <h3>Estado do Pai</h3>
      <p>Mensagem: {{ parentMessage }}</p>
      <p>Contador: {{ parentCount }}</p>
      <button @click="resetState">Reset Estado</button>
    </div>

    <!-- Passando props e escutando emits -->
    <ChildComponent
      :message="parentMessage"
      :count="parentCount"
      :user="currentUser"
      @update-message="handleMessageUpdate"
      @increment="handleIncrement"
      @custom-event="handleCustomEvent"
    >
      <!-- Slot com nome (header) -->
      <template #header>
        <h4>🎯 Header customizado passado pelo pai</h4>
      </template>

      <!-- Slot default -->
      <p>🎉 Conteúdo personalizado passado pelo pai (equivalente ao children do React)</p>
      <p>Este conteúdo é renderizado no slot default do filho</p>

      <!-- Slot scoped - recebendo dados do filho -->
      <template #footer="{ data }">
        <div class="scoped-slot">
          <p>📊 Slot scoped com dados do filho:</p>
          <p>Timestamp: {{ data.timestamp }}</p>
          <p>Count: {{ data.count }}</p>
        </div>
      </template>
    </ChildComponent>

    <!-- Log de eventos customizados -->
    <div v-if="customEvents.length > 0" class="event-log">
      <h3>📝 Log de Eventos Customizados</h3>
      <div v-for="(event, index) in customEvents" :key="index" class="event-item">
        <strong>{{ event.type }}:</strong> {{ JSON.stringify(event.payload, null, 2) }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import ChildComponent from './ChildComponent.vue'

// Estado do componente pai
const parentMessage = ref('Mensagem inicial do pai')
const parentCount = ref(0)

const currentUser = reactive({
  name: 'Admin User',
  email: 'admin@poc.com',
})

const customEvents = ref<Array<{ type: string; payload: any }>>([])

// Handlers dos eventos do filho (equivalente às funções callback do React)
function handleMessageUpdate(newMessage: string) {
  parentMessage.value = newMessage
}

function handleIncrement() {
  parentCount.value++
}

function handleCustomEvent(eventData: { type: string; payload: any }) {
  customEvents.value.push(eventData)
  console.log('Evento customizado recebido:', eventData)
}

function resetState() {
  parentMessage.value = 'Estado resetado!'
  parentCount.value = 0
  customEvents.value = []
}
</script>

<style scoped>
.parent-component {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

.parent-state {
  background: #e3f2fd;
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  border-left: 4px solid #2196f3;
}

.event-log {
  background: #fff3e0;
  border-radius: 8px;
  padding: 1.5rem;
  margin-top: 2rem;
  border-left: 4px solid #ff9800;
}

.event-item {
  background: white;
  padding: 1rem;
  margin: 0.5rem 0;
  border-radius: 4px;
  font-family: monospace;
  font-size: 0.9rem;
  border: 1px solid #e0e0e0;
}

.scoped-slot {
  background: #f3e5f5;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #9c27b0;
}

button {
  background: #2196f3;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  background: #1976d2;
}
</style>

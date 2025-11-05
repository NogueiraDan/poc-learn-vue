<template>
  <div class="communication-demo">
    <h1>🔗 Comunicação Avançada entre Componentes</h1>
    <p class="subtitle">
      Demonstração de <strong>provide/inject</strong>, <strong>event bus</strong>,
      <strong>slots</strong> e padrões avançados de comunicação no Vue
    </p>

    <!-- Theme Provider Demo -->
    <section class="demo-section">
      <h2>🎨 Provide/Inject - Theme Provider</h2>
      <div class="demo-box">
        <div class="theme-controls">
          <button @click="toggleTheme" class="theme-toggle">
            🌓 Tema: {{ theme }} ({{ isDark ? 'Escuro' : 'Claro' }})
          </button>
          <p>Este tema é compartilhado via provide/inject com todos os componentes filhos</p>
        </div>

        <div class="theme-preview" :class="{ dark: isDark }">
          <h3>Preview do Tema</h3>
          <p>Esta área muda de acordo com o tema selecionado</p>
          <div class="theme-indicator">
            {{ isDark ? '🌙 Modo Escuro' : '☀️ Modo Claro' }}
          </div>
        </div>
      </div>
    </section>

    <!-- Event Bus Demo -->
    <section class="demo-section">
      <h2>📡 Event Bus - Comunicação Global</h2>
      <div class="demo-box">
        <div class="event-controls">
          <h3>Emissor de Eventos</h3>
          <div class="button-group">
            <button @click="sendNotification('success')" class="btn-success">✅ Sucesso</button>
            <button @click="sendNotification('error')" class="btn-error">❌ Erro</button>
            <button @click="sendNotification('warning')" class="btn-warning">⚠️ Aviso</button>
            <button @click="sendNotification('info')" class="btn-info">ℹ️ Info</button>
          </div>

          <div class="custom-event">
            <h4>Evento Customizado</h4>
            <input
              v-model="customMessage"
              placeholder="Digite uma mensagem..."
              @keyup.enter="sendCustomEvent"
            />
            <button @click="sendCustomEvent">Enviar Evento</button>
          </div>
        </div>

        <div class="event-listeners">
          <h3>Listeners Ativos</h3>
          <div class="listener-stats">
            <p><strong>Eventos ativos:</strong> {{ activeEvents.join(', ') || 'Nenhum' }}</p>
            <p><strong>Total de listeners:</strong> {{ totalListeners }}</p>
          </div>

          <div class="received-events">
            <h4>Eventos Recebidos:</h4>
            <ul class="event-log">
              <li v-for="event in eventLog" :key="event.id" class="event-item">
                <span class="event-type">{{ event.type }}</span>
                <span class="event-message">{{ event.message }}</span>
                <span class="event-time">{{ event.time }}</span>
              </li>
            </ul>
            <button @click="clearEventLog" v-if="eventLog.length > 0">Limpar Log</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Notifications Display -->
    <div class="notifications-container">
      <div
        v-for="notification in notifications"
        :key="notification.id"
        :class="['notification', `notification--${notification.type}`]"
        @click="removeNotification(notification.id)"
      >
        <span class="notification-message">{{ notification.message }}</span>
        <button class="notification-close">×</button>
      </div>
    </div>

    <!-- Slots Demo -->
    <section class="demo-section">
      <h2>🎰 Slots - Composição de Componentes</h2>
      <div class="demo-box">
        <div class="slots-examples">
          <!-- Exemplo 1: Slots Básicos -->
          <div class="slot-example">
            <h3>Slots Básicos</h3>
            <SlotCard title="Card com Slots" variant="primary">
              <template #header="{ title, subtitle }">
                <h2>{{ title }}</h2>
                <p>{{ subtitle || 'Subtitle via slot props' }}</p>
              </template>

              <template #default="{ data, loading }">
                <div v-if="!loading">
                  <p>Conteúdo principal do card</p>
                  <p><strong>Dados do slot:</strong> {{ data.message }}</p>
                  <p>
                    <small>Timestamp: {{ data.timestamp }}</small>
                  </p>
                </div>
                <div v-else>Carregando...</div>
              </template>

              <template #actions="{ onSave, onCancel, disabled }">
                <button @click="onSave" :disabled="disabled" class="btn-primary">Salvar</button>
                <button @click="onCancel" :disabled="disabled" class="btn-secondary">
                  Cancelar
                </button>
              </template>
            </SlotCard>
          </div>

          <!-- Exemplo 2: Slot Condicional -->
          <div class="slot-example">
            <h3>Slot Condicional</h3>
            <SlotCard variant="secondary" :loading="isLoading">
              <template #header>
                <h2>Card com Loading</h2>
                <button @click="toggleLoading">
                  {{ isLoading ? 'Parar Loading' : 'Iniciar Loading' }}
                </button>
              </template>

              <div v-if="!isLoading">
                <p>Conteúdo visível quando não está carregando</p>
                <ul>
                  <li>Item 1</li>
                  <li>Item 2</li>
                  <li>Item 3</li>
                </ul>
              </div>

              <template #actions="{ onSave }">
                <button @click="onSave" class="btn-success">Ação Customizada</button>
              </template>
            </SlotCard>
          </div>

          <!-- Exemplo 3: Slot Vazio -->
          <div class="slot-example">
            <h3>Slot com Fallback</h3>
            <SlotCard variant="danger">
              <template #header>
                <h2>Card Vazio</h2>
              </template>

              <template #empty>
                <div class="custom-empty">
                  <h3>🚫 Nada para mostrar</h3>
                  <p>Este é um conteúdo customizado para estado vazio</p>
                  <button @click="addSampleContent">Adicionar Conteúdo</button>
                </div>
              </template>
            </SlotCard>
          </div>
        </div>
      </div>
    </section>

    <!-- Comparação React vs Vue -->
    <section class="demo-section">
      <h2>🔄 Comparação com React</h2>
      <div class="comparison-container">
        <div class="react-column">
          <h3>React</h3>
          <pre><code>// Context API (provide/inject)
const ThemeContext = createContext();

function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');
  return (
    &lt;ThemeContext.Provider value=&#123;&#123;theme, setTheme&#125;&#125;&gt;
      {children}
    &lt;/ThemeContext.Provider&gt;
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

// Event Bus (usando EventEmitter ou libs)
import EventEmitter from 'events';
const eventBus = new EventEmitter();

function Component() {
  useEffect(() => {
    const handler = (data) => console.log(data);
    eventBus.on('event', handler);
    return () => eventBus.off('event', handler);
  }, []);
}

// Render Props / Children (slots)
function Card({ children, header, actions }) {
  return (
    &lt;div&gt;
      {header && &lt;header&gt;{header}&lt;/header&gt;}
      &lt;main&gt;{children}&lt;/main&gt;
      {actions && &lt;footer&gt;{actions}&lt;/footer&gt;}
    &lt;/div&gt;
  );
}</code></pre>
        </div>

        <div class="vue-column">
          <h3>Vue</h3>
          <pre><code>// Provide/Inject
const ThemeKey = Symbol('theme');

function useThemeProvider() {
  const theme = ref('light');
  const service = { theme, toggleTheme };
  provide(ThemeKey, service);
  return service;
}

function useTheme() {
  return inject(ThemeKey);
}

// Event Bus
const eventBus = new EventBus();

function useEventBus() {
  return {
    emit: eventBus.emit,
    on: eventBus.on,
    off: eventBus.off
  };
}

// Slots
&lt;template&gt;
  &lt;div&gt;
    &lt;header v-if="$slots.header"&gt;
      &lt;slot name="header" :title="title" /&gt;
    &lt;/header&gt;
    &lt;main&gt;
      &lt;slot :data="slotData" /&gt;
    &lt;/main&gt;
    &lt;footer v-if="$slots.actions"&gt;
      &lt;slot name="actions" :onSave="save" /&gt;
    &lt;/footer&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
        </div>
      </div>
    </section>

    <!-- Conceitos Chave -->
    <section class="demo-section">
      <h2>💡 Conceitos Chave</h2>
      <div class="concepts-grid">
        <div class="concept-card">
          <h3>Provide/Inject</h3>
          <p>
            Dependência injection nativa do Vue para compartilhar dados entre componentes distantes
          </p>
        </div>
        <div class="concept-card">
          <h3>Event Bus</h3>
          <p>Sistema de eventos global para comunicação entre componentes não relacionados</p>
        </div>
        <div class="concept-card">
          <h3>Slots</h3>
          <p>Sistema poderoso de composição de templates com slots nomeados e scoped</p>
        </div>
        <div class="concept-card">
          <h3>Type Safety</h3>
          <p>Todas as comunicações com tipagem TypeScript forte para melhor DX</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import {
  useThemeProvider,
  useNotificationProvider,
  useNotifications,
} from '@/composables/useProvideInject'
import { useEventBus, useTypedEventBus } from '@/composables/useEventBus'
import SlotCard from '@/components/SlotCard.vue'

// Theme Provider
const { theme, toggleTheme, isDark } = useThemeProvider()

// Notifications Provider
const { addNotification } = useNotificationProvider()
const { notifications, removeNotification } = useNotifications()

// Event Bus
const eventBus = useEventBus()
const typedEventBus = useTypedEventBus()

// Estados locais
const customMessage = ref('')
const isLoading = ref(false)
const eventLog = ref<
  Array<{
    id: string
    type: string
    message: string
    time: string
  }>
>([])

// Estados computados
const activeEvents = computed(() => eventBus.getActiveEvents())
const totalListeners = computed(() => {
  return activeEvents.value.reduce((total, event) => {
    return total + eventBus.listenerCount(event)
  }, 0)
})

// Métodos para notificações
const sendNotification = (type: 'success' | 'error' | 'warning' | 'info') => {
  const messages = {
    success: 'Operação realizada com sucesso!',
    error: 'Ops! Algo deu errado.',
    warning: 'Atenção! Verifique os dados.',
    info: 'Informação importante para você.',
  }

  addNotification({
    type,
    message: messages[type],
  })

  // Também emite via event bus
  typedEventBus.emit('notification:show', {
    type,
    message: messages[type],
  })
}

// Métodos para eventos customizados
const sendCustomEvent = () => {
  if (!customMessage.value.trim()) return

  eventBus.emit('custom:message', {
    message: customMessage.value,
    sender: 'CommunicationDemo',
    timestamp: new Date().toISOString(),
  })

  customMessage.value = ''
}

// Outros métodos
const toggleLoading = () => {
  isLoading.value = !isLoading.value
}

const addSampleContent = () => {
  addNotification({
    type: 'info',
    message: 'Conteúdo adicionado! (Esta é apenas uma demonstração)',
  })
}

const clearEventLog = () => {
  eventLog.value = []
}

// Event listeners
let unsubscribeFunctions: (() => void)[] = []

onMounted(() => {
  // Escutar eventos de notificação
  const unsubNotification = eventBus.useListener('notification:show', (data: any) => {
    eventLog.value.unshift({
      id: Date.now().toString(),
      type: 'notification:show',
      message: `${data.type}: ${data.message}`,
      time: new Date().toLocaleTimeString(),
    })
  })

  // Escutar eventos customizados
  const unsubCustom = eventBus.useListener('custom:message', (data: any) => {
    eventLog.value.unshift({
      id: Date.now().toString(),
      type: 'custom:message',
      message: data.message,
      time: new Date().toLocaleTimeString(),
    })
  })

  // Escutar mudanças de tema
  const unsubTheme = typedEventBus.useListener('theme:change', (data) => {
    eventLog.value.unshift({
      id: Date.now().toString(),
      type: 'theme:change',
      message: `Tema alterado para: ${data.theme}`,
      time: new Date().toLocaleTimeString(),
    })
  })

  unsubscribeFunctions = [unsubNotification, unsubCustom, unsubTheme]
})

onUnmounted(() => {
  // Cleanup listeners
  unsubscribeFunctions.forEach((unsubscribe) => unsubscribe())
})
</script>

<style scoped>
.communication-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.subtitle {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  text-align: center;
}

.demo-section {
  margin-bottom: 3rem;
  padding: 2rem;
  background: #f9f9f9;
  border-radius: 12px;
  border: 1px solid #e1e5e9;
}

.demo-section h2 {
  margin-top: 0;
  color: #2c3e50;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

.demo-box {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Theme Demo Styles */
.theme-controls {
  margin-bottom: 2rem;
}

.theme-toggle {
  background: #3498db;
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 1rem;
  transition: background-color 0.2s;
}

.theme-toggle:hover {
  background: #2980b9;
}

.theme-preview {
  padding: 2rem;
  border-radius: 8px;
  transition: all 0.3s ease;
  background: #ecf0f1;
  color: #2c3e50;
}

.theme-preview.dark {
  background: #2c3e50;
  color: #ecf0f1;
}

.theme-indicator {
  font-size: 1.5rem;
  text-align: center;
  margin-top: 1rem;
}

/* Event Bus Styles */
.demo-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.button-group {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.button-group button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  color: white;
}

.btn-success {
  background: #28a745;
}
.btn-error {
  background: #dc3545;
}
.btn-warning {
  background: #ffc107;
  color: #212529;
}
.btn-info {
  background: #17a2b8;
}
.btn-primary {
  background: #007bff;
}
.btn-secondary {
  background: #6c757d;
}

.custom-event {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 6px;
}

.custom-event input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-bottom: 0.5rem;
}

.listener-stats {
  background: #f8f9fa;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
}

.event-log {
  max-height: 200px;
  overflow-y: auto;
  list-style: none;
  padding: 0;
  background: #f8f9fa;
  border-radius: 6px;
  padding: 1rem;
}

.event-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #dee2e6;
  font-size: 0.85rem;
}

.event-type {
  font-weight: bold;
  color: #3498db;
}

.event-time {
  color: #6c757d;
  font-size: 0.75rem;
}

/* Notifications */
.notifications-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.notification {
  min-width: 300px;
  padding: 1rem;
  border-radius: 6px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s ease;
  color: white;
}

.notification:hover {
  transform: translateX(-5px);
}

.notification--success {
  background: #28a745;
}
.notification--error {
  background: #dc3545;
}
.notification--warning {
  background: #ffc107;
  color: #212529;
}
.notification--info {
  background: #17a2b8;
}

.notification-close {
  background: none;
  border: none;
  color: inherit;
  font-size: 1.2rem;
  cursor: pointer;
  margin-left: 1rem;
}

/* Slots Examples */
.slots-examples {
  display: grid;
  gap: 2rem;
}

.slot-example {
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 1.5rem;
}

.slot-example h3 {
  margin-top: 0;
  color: #495057;
}

.custom-empty {
  text-align: center;
  padding: 2rem;
}

.custom-empty h3 {
  color: #e74c3c;
  margin-bottom: 1rem;
}

/* Comparison Styles */
.comparison-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 1rem;
}

.react-column,
.vue-column {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.react-column h3 {
  color: #61dafb;
  margin-top: 0;
}

.vue-column h3 {
  color: #4fc08d;
  margin-top: 0;
}

.comparison-container pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.8rem;
  line-height: 1.4;
}

/* Concepts Grid */
.concepts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.concept-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #3498db;
}

.concept-card h3 {
  margin-top: 0;
  color: #2c3e50;
}

.concept-card p {
  margin-bottom: 0;
  color: #666;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .communication-demo {
    padding: 1rem;
  }

  .demo-box {
    grid-template-columns: 1fr;
  }

  .comparison-container {
    grid-template-columns: 1fr;
  }

  .button-group {
    flex-direction: column;
  }

  .notifications-container {
    right: 10px;
    left: 10px;
  }

  .notification {
    min-width: auto;
  }
}
</style>

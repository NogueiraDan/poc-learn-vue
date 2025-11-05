import { ref, type Ref } from 'vue'

type EventCallback<T = unknown> = (payload: T) => void
type EventMap = Record<string, EventCallback[]>

/**
 * Event Bus - Sistema de eventos global para comunicação entre componentes
 * Equivalente ao EventEmitter do Node.js ou custom events no React
 */
class EventBus {
  private events: Ref<EventMap> = ref({})

  // Escutar um evento
  on<T = unknown>(event: string, callback: EventCallback<T>): () => void {
    if (!this.events.value[event]) {
      this.events.value[event] = []
    }

    this.events.value[event].push(callback as EventCallback)

    // Retorna função para remover o listener
    return () => this.off(event, callback)
  }

  // Remover listener específico
  off<T = unknown>(event: string, callback: EventCallback<T>): void {
    if (!this.events.value[event]) return

    const index = this.events.value[event].indexOf(callback as EventCallback)
    if (index > -1) {
      this.events.value[event].splice(index, 1)
    }
  }

  // Emitir um evento
  emit<T = unknown>(event: string, payload?: T): void {
    if (!this.events.value[event]) return

    this.events.value[event].forEach((callback) => {
      callback(payload)
    })
  }

  // Escutar evento apenas uma vez
  once<T = unknown>(event: string, callback: EventCallback<T>): void {
    const onceCallback: EventCallback<T> = (payload) => {
      callback(payload)
      this.off(event, onceCallback)
    }

    this.on(event, onceCallback)
  }

  // Remover todos os listeners de um evento
  removeAllListeners(event?: string): void {
    if (event) {
      delete this.events.value[event]
    } else {
      this.events.value = {}
    }
  }

  // Listar eventos ativos (útil para debug)
  getActiveEvents(): string[] {
    return Object.keys(this.events.value).filter((event) => this.events.value[event].length > 0)
  }

  // Contar listeners de um evento
  listenerCount(event: string): number {
    return this.events.value[event]?.length || 0
  }
}

// Instância singleton do event bus
const eventBus = new EventBus()

/**
 * Composable para usar o event bus
 * Fornece uma API reativa para comunicação entre componentes
 */
export function useEventBus() {
  return {
    // Método para emitir eventos
    emit: eventBus.emit.bind(eventBus),

    // Método para escutar eventos
    on: eventBus.on.bind(eventBus),

    // Método para remover listeners
    off: eventBus.off.bind(eventBus),

    // Método para escutar apenas uma vez
    once: eventBus.once.bind(eventBus),

    // Métodos utilitários
    removeAllListeners: eventBus.removeAllListeners.bind(eventBus),
    getActiveEvents: eventBus.getActiveEvents.bind(eventBus),
    listenerCount: eventBus.listenerCount.bind(eventBus),

    // Helper para auto-cleanup em onUnmounted
    useListener: <T = unknown>(event: string, callback: EventCallback<T>) => {
      const unsubscribe = eventBus.on(event, callback)

      // Retorna função de cleanup que pode ser chamada manualmente
      // ou automaticamente pelo Vue quando o componente for desmontado
      return unsubscribe
    },
  }
}

// Tipos de eventos predefinidos para type safety
export interface AppEvents {
  'user:login': { userId: string; username: string }
  'user:logout': void
  'notification:show': { message: string; type: 'success' | 'error' | 'warning' | 'info' }
  'notification:hide': { id: string }
  'theme:change': { theme: 'light' | 'dark' | 'auto' }
  'modal:open': { modalId: string; data?: unknown }
  'modal:close': { modalId: string }
  'cart:add': { productId: string; quantity: number }
  'cart:remove': { productId: string }
  'search:query': { query: string; filters?: Record<string, unknown> }
}

// Versão tipada do event bus
export function useTypedEventBus() {
  const bus = useEventBus()

  return {
    emit: <K extends keyof AppEvents>(event: K, payload: AppEvents[K]) => bus.emit(event, payload),

    on: <K extends keyof AppEvents>(event: K, callback: (payload: AppEvents[K]) => void) =>
      bus.on(event, callback),

    off: <K extends keyof AppEvents>(event: K, callback: (payload: AppEvents[K]) => void) =>
      bus.off(event, callback),

    once: <K extends keyof AppEvents>(event: K, callback: (payload: AppEvents[K]) => void) =>
      bus.once(event, callback),

    useListener: <K extends keyof AppEvents>(event: K, callback: (payload: AppEvents[K]) => void) =>
      bus.useListener(event, callback),
  }
}

export default eventBus

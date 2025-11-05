import { ref, watch, type Ref } from 'vue'

/**
 * Composable para gerenciar localStorage de forma reativa
 * Equivalente a criar um custom hook no React para localStorage
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T,
  options: {
    serializer?: {
      read: (value: string) => T
      write: (value: T) => string
    }
  } = {},
) {
  const { serializer = { read: JSON.parse, write: JSON.stringify } } = options

  // Função para ler do localStorage
  const read = (): T => {
    try {
      const item = window.localStorage.getItem(key)
      if (item === null) {
        return defaultValue
      }
      return serializer.read(item)
    } catch (error) {
      console.warn(`Erro ao ler localStorage para a chave "${key}":`, error)
      return defaultValue
    }
  }

  // Função para escrever no localStorage
  const write = (value: T): void => {
    try {
      window.localStorage.setItem(key, serializer.write(value))
    } catch (error) {
      console.warn(`Erro ao escrever no localStorage para a chave "${key}":`, error)
    }
  }

  // Estado reativo
  const storedValue = read()
  const state = ref(storedValue) as Ref<T>

  // Watcher para sincronizar mudanças
  watch(
    state,
    (newValue) => {
      write(newValue)
    },
    { deep: true },
  )

  // Função para atualizar o valor
  const setValue = (value: T | ((prevValue: T) => T)): void => {
    if (typeof value === 'function') {
      state.value = (value as (prevValue: T) => T)(state.value)
    } else {
      state.value = value
    }
  }

  // Função para remover do localStorage
  const removeValue = (): void => {
    try {
      window.localStorage.removeItem(key)
      state.value = defaultValue
    } catch (error) {
      console.warn(`Erro ao remover localStorage para a chave "${key}":`, error)
    }
  }

  // Listener para mudanças externas no localStorage
  const handleStorageChange = (e: StorageEvent) => {
    if (e.key === key && e.newValue !== serializer.write(state.value)) {
      try {
        state.value = e.newValue ? serializer.read(e.newValue) : defaultValue
      } catch (error) {
        console.warn(`Erro ao processar mudança do localStorage:`, error)
      }
    }
  }

  window.addEventListener('storage', handleStorageChange)

  // Cleanup é automático no Vue quando o componente é desmontado

  return [state, setValue, removeValue] as const
}

// Versão simplificada apenas para strings
export function useLocalStorageString(key: string, defaultValue = '') {
  return useLocalStorage(key, defaultValue, {
    serializer: {
      read: (v) => v,
      write: (v) => v,
    },
  })
}

// Versão para arrays
export function useLocalStorageArray<T>(key: string, defaultValue: T[] = []) {
  return useLocalStorage<T[]>(key, defaultValue)
}

// Versão para objetos
export function useLocalStorageObject<T extends Record<string, unknown>>(
  key: string,
  defaultValue: T,
) {
  return useLocalStorage<T>(key, defaultValue)
}

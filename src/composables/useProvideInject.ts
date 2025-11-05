import { inject, provide, type InjectionKey, type Ref, ref, computed } from 'vue'

// Símbolos únicos para injection keys (type-safe)
export const ThemeKey: InjectionKey<{
  theme: Ref<'light' | 'dark' | 'auto'>
  toggleTheme: () => void
  isDark: Ref<boolean>
}> = Symbol('theme')

export const NotificationKey: InjectionKey<{
  notifications: Ref<Notification[]>
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void
  removeNotification: (id: string) => void
  clearNotifications: () => void
}> = Symbol('notifications')

export const ModalKey: InjectionKey<{
  activeModal: Ref<string | null>
  modalData: Ref<unknown>
  openModal: (modalId: string, data?: unknown) => void
  closeModal: () => void
  isModalOpen: (modalId: string) => boolean
}> = Symbol('modal')

// Tipos para as interfaces
export interface Notification {
  id: string
  message: string
  type: 'success' | 'error' | 'warning' | 'info'
  timestamp: number
  duration?: number
}

/**
 * Composable para gerenciar tema global
 * Demonstra provide/inject para estado compartilhado
 */
export function useThemeProvider() {
  const theme = ref<'light' | 'dark' | 'auto'>('light')

  const isDark = computed(() => {
    if (theme.value === 'auto') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return theme.value === 'dark'
  })

  const toggleTheme = () => {
    const themes: Array<'light' | 'dark' | 'auto'> = ['light', 'dark', 'auto']
    const currentIndex = themes.indexOf(theme.value)
    theme.value = themes[(currentIndex + 1) % themes.length]
  }

  const themeService = {
    theme,
    toggleTheme,
    isDark,
  }

  // Provide o serviço
  provide(ThemeKey, themeService)

  return themeService
}

/**
 * Hook para consumir o tema
 */
export function useTheme() {
  const themeService = inject(ThemeKey)

  if (!themeService) {
    throw new Error('useTheme must be used within a component that provides ThemeKey')
  }

  return themeService
}

/**
 * Composable para gerenciar notificações globais
 */
export function useNotificationProvider() {
  const notifications = ref<Notification[]>([])

  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      duration: notification.duration || 5000,
    }

    notifications.value.push(newNotification)

    // Auto-remove após duração especificada
    if (newNotification.duration && newNotification.duration > 0) {
      setTimeout(() => {
        removeNotification(newNotification.id)
      }, newNotification.duration)
    }

    return newNotification.id
  }

  const removeNotification = (id: string) => {
    const index = notifications.value.findIndex((n) => n.id === id)
    if (index > -1) {
      notifications.value.splice(index, 1)
    }
  }

  const clearNotifications = () => {
    notifications.value = []
  }

  const notificationService = {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
  }

  provide(NotificationKey, notificationService)

  return notificationService
}

/**
 * Hook para consumir notificações
 */
export function useNotifications() {
  const notificationService = inject(NotificationKey, null)

  // Se não há provider, cria um estado local
  if (!notificationService) {
    console.warn('useNotifications: Nenhum provider encontrado, usando estado local')

    const notifications = ref<Notification[]>([])

    const addNotification = (notification: Omit<Notification, 'id' | 'timestamp'>) => {
      const newNotification: Notification = {
        ...notification,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        duration: notification.duration || 5000,
      }

      notifications.value.push(newNotification)

      // Auto-remove após duração especificada
      if (newNotification.duration && newNotification.duration > 0) {
        setTimeout(() => {
          removeNotification(newNotification.id)
        }, newNotification.duration)
      }

      return newNotification.id
    }

    const removeNotification = (id: string) => {
      const index = notifications.value.findIndex((n) => n.id === id)
      if (index > -1) {
        notifications.value.splice(index, 1)
      }
    }

    const clearNotifications = () => {
      notifications.value = []
    }

    return {
      notifications,
      addNotification,
      removeNotification,
      clearNotifications,
    }
  }

  return notificationService
}

/**
 * Composable para gerenciar modais globais
 */
export function useModalProvider() {
  const activeModal = ref<string | null>(null)
  const modalData = ref<unknown>(null)

  const openModal = (modalId: string, data?: unknown) => {
    activeModal.value = modalId
    modalData.value = data
  }

  const closeModal = () => {
    activeModal.value = null
    modalData.value = null
  }

  const isModalOpen = (modalId: string) => {
    return activeModal.value === modalId
  }

  const modalService = {
    activeModal,
    modalData,
    openModal,
    closeModal,
    isModalOpen,
  }

  provide(ModalKey, modalService)

  return modalService
}

/**
 * Hook para consumir modais
 */
export function useModal() {
  const modalService = inject(ModalKey)

  if (!modalService) {
    throw new Error('useModal must be used within a component that provides ModalKey')
  }

  return modalService
}

// Utility para criar injection keys customizados type-safe
export function createInjectionKey<T>(description: string): InjectionKey<T> {
  return Symbol(description)
}

// Helper para provide/inject customizado
export function createProvideInject<T>(key: InjectionKey<T>) {
  return {
    provide: (value: T) => provide(key, value),
    inject: (fallback?: T) => {
      const injected = inject(key, fallback)
      if (!injected && !fallback) {
        throw new Error(`Injection key ${key.toString()} not found`)
      }
      return injected!
    },
    injectOptional: () => inject(key),
  }
}

// Exemplo de uso de injection key customizado
export const UserContextKey = createInjectionKey<{
  currentUser: Ref<{ id: string; name: string; email: string } | null>
  login: (user: { id: string; name: string; email: string }) => void
  logout: () => void
  isLoggedIn: Ref<boolean>
}>('user-context')

export const { provide: provideUserContext, inject: injectUserContext } =
  createProvideInject(UserContextKey)

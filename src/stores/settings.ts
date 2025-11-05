import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export type Theme = 'light' | 'dark' | 'auto'
export type Language = 'pt-br' | 'en' | 'es'

export interface AppSettings {
  theme: Theme
  language: Language
  notifications: boolean
  autoSave: boolean
  pageSize: number
}

export const useSettingsStore = defineStore('settings', () => {
  // State
  const settings = ref<AppSettings>({
    theme: 'light',
    language: 'pt-br',
    notifications: true,
    autoSave: true,
    pageSize: 10,
  })

  const isFirstVisit = ref(true)

  // Getters
  const isDarkMode = computed(() => {
    if (settings.value.theme === 'auto') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return settings.value.theme === 'dark'
  })

  const currentLanguageLabel = computed(() => {
    const labels: Record<Language, string> = {
      'pt-br': 'Português (Brasil)',
      en: 'English',
      es: 'Español',
    }
    return labels[settings.value.language]
  })

  const themeClass = computed(() => {
    if (isDarkMode.value) return 'dark-theme'
    return 'light-theme'
  })

  // Actions
  function updateTheme(newTheme: Theme) {
    settings.value.theme = newTheme
    saveToLocalStorage()
    applyTheme()
  }

  function updateLanguage(newLanguage: Language) {
    settings.value.language = newLanguage
    saveToLocalStorage()
  }

  function toggleNotifications() {
    settings.value.notifications = !settings.value.notifications
    saveToLocalStorage()
  }

  function toggleAutoSave() {
    settings.value.autoSave = !settings.value.autoSave
    saveToLocalStorage()
  }

  function updatePageSize(newPageSize: number) {
    settings.value.pageSize = Math.max(5, Math.min(50, newPageSize))
    saveToLocalStorage()
  }

  function resetSettings() {
    settings.value = {
      theme: 'light',
      language: 'pt-br',
      notifications: true,
      autoSave: true,
      pageSize: 10,
    }
    saveToLocalStorage()
    applyTheme()
  }

  function loadFromLocalStorage() {
    try {
      const saved = localStorage.getItem('app-settings')
      if (saved) {
        const parsedSettings = JSON.parse(saved)
        settings.value = { ...settings.value, ...parsedSettings }
        isFirstVisit.value = false
      }
    } catch (error) {
      console.warn('Erro ao carregar configurações:', error)
    }
    applyTheme()
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem('app-settings', JSON.stringify(settings.value))
    } catch (error) {
      console.warn('Erro ao salvar configurações:', error)
    }
  }

  function applyTheme() {
    const html = document.documentElement
    html.className = themeClass.value

    // Aplicar CSS custom properties baseado no tema
    if (isDarkMode.value) {
      html.style.setProperty('--bg-color', '#1a1a1a')
      html.style.setProperty('--text-color', '#ffffff')
      html.style.setProperty('--primary-color', '#42b883')
    } else {
      html.style.setProperty('--bg-color', '#ffffff')
      html.style.setProperty('--text-color', '#2c3e50')
      html.style.setProperty('--primary-color', '#42b883')
    }
  }

  function exportSettings() {
    return JSON.stringify(settings.value, null, 2)
  }

  function importSettings(settingsJson: string) {
    try {
      const imported = JSON.parse(settingsJson)
      settings.value = { ...settings.value, ...imported }
      saveToLocalStorage()
      applyTheme()
      return true
    } catch (error) {
      console.error('Erro ao importar configurações:', error)
      return false
    }
  }

  // Listener para mudanças do sistema de tema
  function initThemeListener() {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', () => {
      if (settings.value.theme === 'auto') {
        applyTheme()
      }
    })
  }

  return {
    // State
    settings,
    isFirstVisit,
    // Getters
    isDarkMode,
    currentLanguageLabel,
    themeClass,
    // Actions
    updateTheme,
    updateLanguage,
    toggleNotifications,
    toggleAutoSave,
    updatePageSize,
    resetSettings,
    loadFromLocalStorage,
    saveToLocalStorage,
    applyTheme,
    exportSettings,
    importSettings,
    initThemeListener,
  }
})

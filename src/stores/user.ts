import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface User {
  id: number
  name: string
  email: string
  role: 'admin' | 'user' | 'moderator'
  avatar?: string
  isActive: boolean
  createdAt: Date
}

export const useUserStore = defineStore('user', () => {
  // State
  const users = ref<User[]>([])
  const currentUser = ref<User | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Getters
  const userCount = computed(() => users.value.length)
  const activeUsers = computed(() => users.value.filter((user) => user.isActive))
  const adminUsers = computed(() => users.value.filter((user) => user.role === 'admin'))
  const isLoggedIn = computed(() => currentUser.value !== null)
  const isAdmin = computed(() => currentUser.value?.role === 'admin')

  // Actions
  async function loadUsers() {
    loading.value = true
    error.value = null

    try {
      // Simular API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Mock data
      users.value = [
        {
          id: 1,
          name: 'João Silva',
          email: 'joao@email.com',
          role: 'admin',
          isActive: true,
          createdAt: new Date('2023-01-15'),
        },
        {
          id: 2,
          name: 'Maria Santos',
          email: 'maria@email.com',
          role: 'user',
          isActive: true,
          createdAt: new Date('2023-02-20'),
        },
        {
          id: 3,
          name: 'Pedro Costa',
          email: 'pedro@email.com',
          role: 'moderator',
          isActive: false,
          createdAt: new Date('2023-03-10'),
        },
      ]
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro desconhecido'
    } finally {
      loading.value = false
    }
  }

  async function login(email: string, password: string) {
    loading.value = true
    error.value = null

    try {
      // Simular API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Mock authentication
      const user = users.value.find((u) => u.email === email)

      if (!user) {
        throw new Error('Usuário não encontrado')
      }

      if (password !== 'password123') {
        throw new Error('Senha incorreta')
      }

      currentUser.value = user
      return user
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro no login'
      throw err
    } finally {
      loading.value = false
    }
  }

  function logout() {
    currentUser.value = null
    error.value = null
  }

  async function createUser(userData: Omit<User, 'id' | 'createdAt'>) {
    loading.value = true
    error.value = null

    try {
      // Simular API call
      await new Promise((resolve) => setTimeout(resolve, 500))

      const newUser: User = {
        ...userData,
        id: Math.max(...users.value.map((u) => u.id)) + 1,
        createdAt: new Date(),
      }

      users.value.push(newUser)
      return newUser
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Erro ao criar usuário'
      throw err
    } finally {
      loading.value = false
    }
  }

  function updateUser(id: number, updates: Partial<User>) {
    const userIndex = users.value.findIndex((u) => u.id === id)
    if (userIndex !== -1) {
      users.value[userIndex] = { ...users.value[userIndex], ...updates }

      // Atualizar usuário atual se for o mesmo
      if (currentUser.value?.id === id) {
        currentUser.value = users.value[userIndex]
      }
    }
  }

  function deleteUser(id: number) {
    const userIndex = users.value.findIndex((u) => u.id === id)
    if (userIndex !== -1) {
      users.value.splice(userIndex, 1)

      // Fazer logout se for o usuário atual
      if (currentUser.value?.id === id) {
        currentUser.value = null
      }
    }
  }

  function getUserById(id: number) {
    return users.value.find((user) => user.id === id)
  }

  function clearError() {
    error.value = null
  }

  return {
    // State
    users,
    currentUser,
    loading,
    error,
    // Getters
    userCount,
    activeUsers,
    adminUsers,
    isLoggedIn,
    isAdmin,
    // Actions
    loadUsers,
    login,
    logout,
    createUser,
    updateUser,
    deleteUser,
    getUserById,
    clearError,
  }
})

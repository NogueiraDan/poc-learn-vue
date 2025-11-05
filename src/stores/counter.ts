import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  // State
  const count = ref(0)
  const history = ref<{ action: string; timestamp: Date; value: number }[]>([])

  // Getters (computed)
  const doubleCount = computed(() => count.value * 2)
  const isEven = computed(() => count.value % 2 === 0)
  const isPositive = computed(() => count.value > 0)
  const status = computed(() => {
    if (count.value === 0) return 'zero'
    if (count.value > 0) return 'positive'
    return 'negative'
  })

  // Actions
  function increment() {
    count.value++
    addToHistory('increment', count.value)
  }

  function decrement() {
    count.value--
    addToHistory('decrement', count.value)
  }

  function incrementBy(amount: number) {
    count.value += amount
    addToHistory(`increment by ${amount}`, count.value)
  }

  function reset() {
    count.value = 0
    addToHistory('reset', count.value)
  }

  function setCount(newValue: number) {
    count.value = newValue
    addToHistory(`set to ${newValue}`, count.value)
  }

  // Private helper
  function addToHistory(action: string, value: number) {
    history.value.push({
      action,
      timestamp: new Date(),
      value,
    })

    // Manter apenas os últimos 10 registros
    if (history.value.length > 10) {
      history.value = history.value.slice(-10)
    }
  }

  function clearHistory() {
    history.value = []
  }

  return {
    // State
    count,
    history,
    // Getters
    doubleCount,
    isEven,
    isPositive,
    status,
    // Actions
    increment,
    decrement,
    incrementBy,
    reset,
    setCount,
    clearHistory,
  }
})

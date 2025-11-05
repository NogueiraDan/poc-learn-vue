import { ref, computed, watch, onMounted, onUnmounted, type Ref } from 'vue'

/**
 * Composable para debounce de valores reativos
 * Equivalente ao useDebounce do React
 */
export function useDebounce<T>(value: Ref<T>, delay: number) {
  const debouncedValue = ref(value.value) as Ref<T>

  watch(value, (newValue) => {
    const timer = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay)

    // Cleanup do timer anterior
    return () => clearTimeout(timer)
  })

  return debouncedValue
}

/**
 * Composable para throttle de funções
 * Limita a execução de uma função a um intervalo específico
 */
export function useThrottle<T extends (...args: unknown[]) => unknown>(fn: T, delay: number): T {
  let timeoutId: number | null = null
  let lastExecTime = 0

  return ((...args: Parameters<T>) => {
    const currentTime = Date.now()

    if (currentTime - lastExecTime > delay) {
      lastExecTime = currentTime
      return fn(...args)
    }

    if (timeoutId) {
      clearTimeout(timeoutId)
    }

    timeoutId = window.setTimeout(
      () => {
        lastExecTime = Date.now()
        fn(...args)
      },
      delay - (currentTime - lastExecTime),
    )
  }) as T
}

/**
 * Composable para intersection observer (lazy loading)
 * Detecta quando um elemento entra na viewport
 */
export function useIntersectionObserver(options: IntersectionObserverInit = {}) {
  const target = ref<Element | null>(null)
  const isIntersecting = ref(false)
  const isSupported = typeof IntersectionObserver !== 'undefined'

  let observer: IntersectionObserver | null = null

  const stop = () => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  const start = () => {
    if (!isSupported || !target.value) return

    stop()

    observer = new IntersectionObserver(
      ([entry]) => {
        isIntersecting.value = entry.isIntersecting
      },
      {
        threshold: 0.1,
        ...options,
      },
    )

    observer.observe(target.value)
  }

  onUnmounted(stop)

  watch(target, start, { immediate: true })

  return {
    target,
    isIntersecting,
    isSupported,
    start,
    stop,
  }
}

/**
 * Composable para memoização de computeds pesados
 * Cache de resultados baseado em chaves
 */
export function useMemo<T, K extends string | number>(fn: (key: K) => T, deps: Ref<K[]> = ref([])) {
  const cache = new Map<K, T>()

  const memoizedFn = (key: K): T => {
    if (cache.has(key)) {
      return cache.get(key)!
    }

    const result = fn(key)
    cache.set(key, result)
    return result
  }

  // Limpar cache quando dependências mudam
  watch(
    deps,
    () => {
      cache.clear()
    },
    { deep: true },
  )

  const clearCache = () => cache.clear()
  const getCacheSize = () => cache.size
  const hasCached = (key: K) => cache.has(key)

  return {
    memoizedFn,
    clearCache,
    getCacheSize,
    hasCached,
  }
}

/**
 * Composable para virtual scrolling simples
 * Renderiza apenas itens visíveis para listas grandes
 */
export function useVirtualScroll<T>(items: Ref<T[]>, itemHeight: number, containerHeight: number) {
  const scrollTop = ref(0)
  const containerRef = ref<HTMLElement | null>(null)

  const visibleRange = computed(() => {
    const start = Math.floor(scrollTop.value / itemHeight)
    const visibleCount = Math.ceil(containerHeight / itemHeight)
    const end = Math.min(start + visibleCount + 2, items.value.length) // +2 para buffer

    return { start: Math.max(0, start - 1), end } // -1 para buffer superior
  })

  const visibleItems = computed(() => {
    const { start, end } = visibleRange.value
    return items.value.slice(start, end).map((item, index) => ({
      item,
      index: start + index,
      offsetY: (start + index) * itemHeight,
    }))
  })

  const totalHeight = computed(() => items.value.length * itemHeight)

  let lastScrollTime = 0
  const handleScroll = (event: Event) => {
    const now = Date.now()
    if (now - lastScrollTime < 16) return // ~60fps throttle

    lastScrollTime = now
    const target = event.target as HTMLElement
    scrollTop.value = target.scrollTop
  }

  onMounted(() => {
    if (containerRef.value) {
      containerRef.value.addEventListener('scroll', handleScroll)
    }
  })

  onUnmounted(() => {
    if (containerRef.value) {
      containerRef.value.removeEventListener('scroll', handleScroll)
    }
  })

  return {
    containerRef,
    visibleItems,
    totalHeight,
    visibleRange,
    scrollTop,
  }
}

/**
 * Composable para lazy loading de imagens
 */
export function useLazyImage() {
  const { target, isIntersecting } = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '50px',
  })

  const imageRef = ref<HTMLImageElement | null>(null)
  const isLoaded = ref(false)
  const isError = ref(false)
  const isLoading = ref(false)

  const loadImage = (src: string) => {
    if (!src || isLoaded.value) return

    isLoading.value = true
    isError.value = false

    const img = new Image()

    img.onload = () => {
      if (imageRef.value) {
        imageRef.value.src = src
        isLoaded.value = true
        isLoading.value = false
      }
    }

    img.onerror = () => {
      isError.value = true
      isLoading.value = false
    }

    img.src = src
  }

  // Auto-load quando entra na viewport
  watch(isIntersecting, (visible) => {
    if (visible && imageRef.value?.dataset.src) {
      loadImage(imageRef.value.dataset.src)
    }
  })

  return {
    imageRef: target,
    isLoaded,
    isError,
    isLoading,
    loadImage,
  }
}

/**
 * Composable para performance monitoring
 * Mede tempo de execução de operações
 */
export function usePerformanceMonitor() {
  const measurements = ref<
    Array<{
      name: string
      duration: number
      timestamp: number
    }>
  >([])

  const measure = <T>(name: string, fn: () => T): T => {
    const start = performance.now()
    const result = fn()
    const end = performance.now()

    measurements.value.push({
      name,
      duration: end - start,
      timestamp: Date.now(),
    })

    return result
  }

  const measureAsync = async <T>(name: string, fn: () => Promise<T>): Promise<T> => {
    const start = performance.now()
    const result = await fn()
    const end = performance.now()

    measurements.value.push({
      name,
      duration: end - start,
      timestamp: Date.now(),
    })

    return result
  }

  const clearMeasurements = () => {
    measurements.value = []
  }

  const getAverageTime = (name: string) => {
    const filtered = measurements.value.filter((m) => m.name === name)
    if (filtered.length === 0) return 0

    const total = filtered.reduce((sum, m) => sum + m.duration, 0)
    return total / filtered.length
  }

  const getStats = () => {
    const groupedByName = measurements.value.reduce(
      (acc, measurement) => {
        if (!acc[measurement.name]) {
          acc[measurement.name] = []
        }
        acc[measurement.name].push(measurement.duration)
        return acc
      },
      {} as Record<string, number[]>,
    )

    return Object.entries(groupedByName).map(([name, durations]) => ({
      name,
      count: durations.length,
      average: durations.reduce((sum, d) => sum + d, 0) / durations.length,
      min: Math.min(...durations),
      max: Math.max(...durations),
      total: durations.reduce((sum, d) => sum + d, 0),
    }))
  }

  return {
    measurements: computed(() => measurements.value),
    measure,
    measureAsync,
    clearMeasurements,
    getAverageTime,
    getStats,
  }
}

/**
 * Composable para otimização de re-renders
 * Shallow comparison para objetos
 */
export function useShallowRef<T extends Record<string, unknown>>(initialValue: T) {
  const state = ref(initialValue)

  const update = (newValue: Partial<T>) => {
    const current = state.value
    let hasChanged = false

    // Shallow comparison
    for (const key in newValue) {
      if (current[key] !== newValue[key]) {
        hasChanged = true
        break
      }
    }

    if (hasChanged) {
      state.value = { ...current, ...newValue }
    }
  }

  return {
    state: computed(() => state.value),
    update,
  }
}

/**
 * Composable para cache com TTL (Time To Live)
 */
export function useCache<T>(defaultTTL: number = 5 * 60 * 1000) {
  // 5 minutos
  const cache = new Map<string, { value: T; expires: number }>()

  const set = (key: string, value: T, ttl: number = defaultTTL) => {
    cache.set(key, {
      value,
      expires: Date.now() + ttl,
    })
  }

  const get = (key: string): T | null => {
    const entry = cache.get(key)

    if (!entry) return null

    if (Date.now() > entry.expires) {
      cache.delete(key)
      return null
    }

    return entry.value
  }

  const has = (key: string): boolean => {
    return get(key) !== null
  }

  const clear = () => {
    cache.clear()
  }

  const remove = (key: string) => {
    cache.delete(key)
  }

  const size = computed(() => cache.size)

  // Cleanup automático de entradas expiradas
  const cleanup = () => {
    const now = Date.now()
    for (const [key, entry] of cache.entries()) {
      if (now > entry.expires) {
        cache.delete(key)
      }
    }
  }

  // Cleanup a cada 5 minutos
  const cleanupInterval = setInterval(cleanup, 5 * 60 * 1000)

  onUnmounted(() => {
    clearInterval(cleanupInterval)
  })

  return {
    set,
    get,
    has,
    clear,
    remove,
    size,
    cleanup,
  }
}

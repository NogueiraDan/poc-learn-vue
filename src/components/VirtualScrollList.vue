<!--
  Componente de Virtual Scrolling para listas grandes
  Equivalente ao React Window/React Virtualized
-->
<template>
  <div
    ref="containerRef"
    class="virtual-scroll-container"
    :style="{ height: `${containerHeight}px` }"
    @scroll="handleScroll"
  >
    <!-- Spacer superior -->
    <div :style="{ height: `${visibleRange.start * itemHeight}px` }"></div>

    <!-- Itens visíveis -->
    <div
      v-for="{ item, index, offsetY } in visibleItems"
      :key="getItemKey ? getItemKey(item, index) : index"
      class="virtual-item"
      :style="{
        height: `${itemHeight}px`,
        transform: `translateY(${offsetY}px)`,
        position: 'absolute',
        width: '100%',
        top: 0,
      }"
    >
      <slot :item="item" :index="index" />
    </div>

    <!-- Spacer inferior -->
    <div
      :style="{
        height: `${(items.length - visibleRange.end) * itemHeight}px`,
        marginTop: `${visibleRange.end * itemHeight}px`,
      }"
    ></div>

    <!-- Info de debug (opcional) -->
    <div v-if="showDebugInfo" class="debug-info">
      <div>Total Items: {{ items.length }}</div>
      <div>Visible Range: {{ visibleRange.start }} - {{ visibleRange.end }}</div>
      <div>Rendered Items: {{ visibleItems.length }}</div>
      <div>Scroll Top: {{ Math.round(scrollTop) }}px</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

interface Props {
  items: unknown[]
  itemHeight: number
  containerHeight: number
  getItemKey?: (item: unknown, index: number) => string | number
  showDebugInfo?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  getItemKey: undefined,
  showDebugInfo: false,
})

const containerRef = ref<HTMLElement | null>(null)
const scrollTop = ref(0)

const visibleRange = computed(() => {
  const start = Math.floor(scrollTop.value / props.itemHeight)
  const visibleCount = Math.ceil(props.containerHeight / props.itemHeight)
  const end = Math.min(start + visibleCount + 2, props.items.length) // +2 buffer

  return { start: Math.max(0, start - 1), end } // -1 buffer superior
})

const visibleItems = computed(() => {
  const { start, end } = visibleRange.value
  return props.items.slice(start, end).map((item, index) => ({
    item,
    index: start + index,
    offsetY: (start + index) * props.itemHeight,
  }))
})

let lastScrollTime = 0
const handleScroll = (event: Event) => {
  const now = Date.now()
  if (now - lastScrollTime < 16) return // Throttle ~60fps

  lastScrollTime = now
  const target = event.target as HTMLElement
  scrollTop.value = target.scrollTop
}

onMounted(() => {
  if (containerRef.value) {
    containerRef.value.addEventListener('scroll', handleScroll, { passive: true })
  }
})

onUnmounted(() => {
  if (containerRef.value) {
    containerRef.value.removeEventListener('scroll', handleScroll)
  }
})

// Expor métodos úteis
const scrollToIndex = (index: number) => {
  if (containerRef.value) {
    const targetScrollTop = index * props.itemHeight
    containerRef.value.scrollTop = targetScrollTop
  }
}

const scrollToTop = () => scrollToIndex(0)
const scrollToBottom = () => scrollToIndex(props.items.length - 1)

defineExpose({
  scrollToIndex,
  scrollToTop,
  scrollToBottom,
  visibleRange,
  scrollTop,
})
</script>

<style scoped>
.virtual-scroll-container {
  overflow-y: auto;
  position: relative;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.virtual-item {
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  padding: 0 16px;
  box-sizing: border-box;
}

.debug-info {
  position: sticky;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 8px;
  font-size: 12px;
  font-family: monospace;
  z-index: 10;
}

.debug-info div {
  margin-bottom: 2px;
}

/* Scrollbar personalizada */
.virtual-scroll-container::-webkit-scrollbar {
  width: 8px;
}

.virtual-scroll-container::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.virtual-scroll-container::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.virtual-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>

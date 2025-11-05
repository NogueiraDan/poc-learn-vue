<!--
  Componente de imagem com lazy loading
  Equivalente ao React com Intersection Observer
-->
<template>
  <div class="lazy-image-container">
    <img
      ref="imageRef"
      :alt="alt"
      :class="['lazy-image', { loading: isLoading, loaded: isLoaded, error: isError }]"
      @load="handleLoad"
      @error="handleError"
    />

    <!-- Placeholder enquanto carrega -->
    <div v-if="!isLoaded && !isError" class="placeholder">
      <div v-if="isLoading" class="loading-spinner"></div>
      <div v-else class="placeholder-text">
        {{ placeholder || 'Imagem será carregada ao entrar na viewport' }}
      </div>
    </div>

    <!-- Estado de erro -->
    <div v-if="isError" class="error-state">
      <span>❌ Erro ao carregar imagem</span>
      <button @click="retry" class="retry-btn">Tentar novamente</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useIntersectionObserver } from '@/composables/usePerformance'

interface Props {
  src: string
  alt: string
  placeholder?: string
  loadEagerly?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '',
  loadEagerly: false,
})

const imageRef = ref<HTMLImageElement | null>(null)
const isLoaded = ref(false)
const isError = ref(false)
const isLoading = ref(false)

const { target, isIntersecting } = useIntersectionObserver({
  threshold: 0.1,
  rootMargin: '50px',
})

const loadImage = (src: string) => {
  if (!src || isLoaded.value) return

  isLoading.value = true
  isError.value = false

  if (imageRef.value) {
    imageRef.value.src = src
  }
}

const handleLoad = () => {
  isLoaded.value = true
  isLoading.value = false
}

const handleError = () => {
  isError.value = true
  isLoading.value = false
}

const retry = () => {
  loadImage(props.src)
}

// Vincular o ref da imagem ao intersection observer
watch(
  imageRef,
  (el) => {
    target.value = el
  },
  { immediate: true },
)

// Carregar quando entra na viewport ou imediatamente se loadEagerly
watch(
  [isIntersecting, () => props.loadEagerly, () => props.src],
  ([visible, eager, src]) => {
    if ((visible || eager) && src) {
      loadImage(src)
    }
  },
  { immediate: true },
)
</script>

<style scoped>
.lazy-image-container {
  position: relative;
  width: 100%;
  min-height: 200px;
  background-color: #f5f5f5;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.lazy-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.3s ease;
  opacity: 0;
}

.lazy-image.loaded {
  opacity: 1;
}

.lazy-image.loading {
  opacity: 0.5;
}

.placeholder {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: #666;
  z-index: 1;
}

.placeholder-text {
  padding: 20px;
  font-size: 14px;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #42b883;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 10px;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.error-state {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: #e74c3c;
  z-index: 1;
}

.retry-btn {
  margin-top: 10px;
  padding: 8px 16px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.retry-btn:hover {
  background: #c0392b;
}
</style>

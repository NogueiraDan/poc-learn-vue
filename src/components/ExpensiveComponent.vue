<!--
  Componente pesado para demonstrar lazy loading
  Simula um componente que demora para carregar e processar
-->
<template>
  <div class="expensive-component">
    <h4>🚀 Componente Pesado Carregado!</h4>

    <div class="stats">
      <div class="stat-card">
        <h5>📊 Dados Processados</h5>
        <p>{{ data.length }} itens</p>
      </div>

      <div class="stat-card">
        <h5>⏱️ Tempo de Processamento</h5>
        <p>{{ processingTime }}ms</p>
      </div>

      <div class="stat-card">
        <h5>💾 Memória Estimada</h5>
        <p>{{ memoryUsage }}KB</p>
      </div>
    </div>

    <div class="actions">
      <button @click="processData" :disabled="isProcessing" class="process-btn">
        {{ isProcessing ? 'Processando...' : 'Processar Dados' }}
      </button>

      <button @click="generateReport" class="report-btn">Gerar Relatório</button>
    </div>

    <!-- Chart simulado -->
    <div class="chart-container">
      <h5>📈 Visualização dos Dados</h5>
      <div class="fake-chart">
        <div
          v-for="(bar, index) in chartData"
          :key="index"
          class="chart-bar"
          :style="{
            height: `${bar.height}%`,
            backgroundColor: bar.color,
            animationDelay: `${index * 100}ms`,
          }"
          :title="`${bar.label}: ${bar.value}`"
        ></div>
      </div>
    </div>

    <!-- Tabela virtual para grandes datasets -->
    <div class="data-preview">
      <h5>🗂️ Preview dos Dados (Virtual Scroll)</h5>
      <VirtualScrollList
        :items="data"
        :item-height="40"
        :container-height="200"
        :show-debug-info="true"
      >
        <template #default="{ item, index }">
          <div class="data-row">
            <span class="index">#{{ index }}</span>
            <span class="name">{{ (item as DataItem).name }}</span>
            <span class="value">{{ Math.round((item as DataItem).value) }}</span>
            <span class="category">{{ (item as DataItem).category }}</span>
          </div>
        </template>
      </VirtualScrollList>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import VirtualScrollList from './VirtualScrollList.vue'
import { usePerformanceMonitor } from '@/composables/usePerformance'

interface DataItem {
  id: number
  name: string
  value: number
  category: string
  timestamp: string
}

interface Props {
  data: DataItem[]
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'heavy-operation', result: unknown): void
}>()

const { measure, measureAsync } = usePerformanceMonitor()

const isProcessing = ref(false)
const processingTime = ref(0)

// Simular processamento pesado na montagem
onMounted(async () => {
  processingTime.value = await measureAsync('component-initialization', async () => {
    // Simular operação assíncrona pesada
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Simular cálculos pesados
    let sum = 0
    for (let i = 0; i < 1000000; i++) {
      sum += Math.random()
    }

    return sum
  })
})

const memoryUsage = computed(() => {
  // Estimar uso de memória baseado no tamanho dos dados
  const itemSize = 100 // bytes estimados por item
  return Math.round((props.data.length * itemSize) / 1024)
})

const chartData = computed(() =>
  measure('chart-data-generation', () => {
    const categories = [...new Set(props.data.map((item) => item.category))]

    return categories.map((category, index) => {
      const categoryData = props.data.filter((item) => item.category === category)
      const average = categoryData.reduce((sum, item) => sum + item.value, 0) / categoryData.length

      return {
        label: category,
        value: Math.round(average),
        height: Math.min((average / 1000) * 100, 100),
        color: `hsl(${(index * 360) / categories.length}, 70%, 60%)`,
      }
    })
  }),
)

const processData = async () => {
  isProcessing.value = true

  try {
    const result = await measureAsync('heavy-data-processing', async () => {
      // Simular processamento pesado
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Operações matemáticas intensivas
      const processed = props.data.map((item) => ({
        ...item,
        processed: true,
        score: Math.sin(item.value) * Math.cos(item.id) * 1000,
        normalized:
          (item.value - Math.min(...props.data.map((d) => d.value))) /
          (Math.max(...props.data.map((d) => d.value)) -
            Math.min(...props.data.map((d) => d.value))),
      }))

      return processed
    })

    emit('heavy-operation', result)
  } finally {
    isProcessing.value = false
  }
}

const generateReport = () => {
  measure('report-generation', () => {
    const report = {
      totalItems: props.data.length,
      categories: [...new Set(props.data.map((item) => item.category))].length,
      averageValue: props.data.reduce((sum, item) => sum + item.value, 0) / props.data.length,
      maxValue: Math.max(...props.data.map((item) => item.value)),
      minValue: Math.min(...props.data.map((item) => item.value)),
      generatedAt: new Date().toISOString(),
    }

    console.log('📊 Relatório Gerado:', report)

    // Simular download do relatório
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'relatorio-dados.json'
    a.click()
    URL.revokeObjectURL(url)
  })
}
</script>

<style scoped>
.expensive-component {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 15px;
  margin: 20px 0;
}

.stat-card {
  padding: 15px;
  background: #f8f9fa;
  border-radius: 6px;
  text-align: center;
  border: 1px solid #e9ecef;
}

.stat-card h5 {
  margin: 0 0 8px 0;
  color: #495057;
  font-size: 14px;
}

.stat-card p {
  margin: 0;
  font-size: 18px;
  font-weight: bold;
  color: #42b883;
}

.actions {
  display: flex;
  gap: 10px;
  margin: 20px 0;
  flex-wrap: wrap;
}

.process-btn,
.report-btn {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.2s;
}

.process-btn {
  background: #42b883;
  color: white;
}

.process-btn:hover:not(:disabled) {
  background: #369870;
}

.process-btn:disabled {
  background: #95a5a6;
  cursor: not-allowed;
}

.report-btn {
  background: #3498db;
  color: white;
}

.report-btn:hover {
  background: #2980b9;
}

.chart-container {
  margin: 20px 0;
}

.chart-container h5 {
  margin-bottom: 15px;
  color: #495057;
}

.fake-chart {
  display: flex;
  align-items: end;
  gap: 4px;
  height: 120px;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 6px;
  border: 1px solid #e9ecef;
}

.chart-bar {
  flex: 1;
  min-height: 5px;
  border-radius: 2px 2px 0 0;
  animation: slideUp 0.5s ease-out both;
  cursor: pointer;
  transition: opacity 0.2s;
}

.chart-bar:hover {
  opacity: 0.8;
}

@keyframes slideUp {
  from {
    height: 0;
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.data-preview {
  margin-top: 20px;
}

.data-preview h5 {
  margin-bottom: 10px;
  color: #495057;
}

.data-row {
  display: grid;
  grid-template-columns: 60px 1fr 80px 120px;
  gap: 10px;
  align-items: center;
  width: 100%;
  height: 100%;
}

.data-row .index {
  font-family: monospace;
  color: #6c757d;
  font-size: 12px;
}

.data-row .name {
  font-weight: 500;
  color: #495057;
}

.data-row .value {
  font-family: monospace;
  color: #42b883;
  font-weight: bold;
  text-align: right;
}

.data-row .category {
  background: #e9ecef;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  color: #6c757d;
  text-align: center;
}
</style>

<template>
  <div ref="chartEl" class="echart-box" :style="{ height: height + 'px' }"></div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  option: { type: Object, required: true },
  height: { type: Number, default: 250 },
  themeKey: { type: String, default: '' },
})

const chartEl = ref(null)
let chartInstance = null
let ro = null

const FONT = 'InterVariable, "Inter var", sans-serif'

function renderChart() {
  if (!chartEl.value) return
  if (!chartInstance) {
    chartInstance = echarts.init(chartEl.value, null, { renderer: 'canvas' })
  }
  chartInstance.setOption({
    textStyle: { fontFamily: FONT, fontSize: 12 },
    ...props.option,
  }, true)
}

watch(
  () => [props.option, props.themeKey],
  async () => {
    await nextTick()
    renderChart()
  },
  { deep: true }
)

onMounted(async () => {
  await nextTick()
  renderChart()
  ro = new ResizeObserver(() => {
    chartInstance?.resize()
  })
  if (chartEl.value) ro.observe(chartEl.value)
})

onUnmounted(() => {
  ro?.disconnect()
  chartInstance?.dispose()
  chartInstance = null
})
</script>

<style scoped>
.echart-box {
  width: 100%;
  min-width: 0;
  min-height: 0;
}
</style>

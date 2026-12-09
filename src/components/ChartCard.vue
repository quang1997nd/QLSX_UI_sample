<template>
  <section class="card chart-card">
    <div class="chart-card__head">
      <div class="chart-card__title-row">
        <h3 class="h3">{{ title }}</h3>
      </div>
      <div class="chart-card__sub">{{ subtitle }}</div>
      <div v-if="summaryText" class="chart-card__summary">
        <span class="summary-dot" aria-hidden="true">
          <TIcon name="circle-check" :size="15" />
        </span>
        <span class="summary-text">{{ summaryText }}</span>
      </div>
    </div>

    <div class="chart-card__body" :class="{ 'chart-card__body--donut': kind === 'donut' }">
      <EChartBox :option="chartOption" :height="chartHeight" :theme-key="themeKey" />

      <div v-if="kind === 'donut' && centerTotal !== null" class="donut-center" aria-hidden="true">
        <div class="donut-center__val tnum">{{ fmtNum(centerTotal) }}</div>
        <div class="donut-center__lbl">{{ centerLabel }}</div>
      </div>
    </div>

    <div v-if="kind === 'donut'" class="donut-legend">
      <div v-for="item in legendItems" :key="item.name" class="donut-legend__item">
        <span class="donut-legend__dot" :style="{ background: item.color }"></span>
        <span class="donut-legend__name" :title="item.name">{{ item.name }}</span>
        <span class="donut-legend__val tnum">{{ fmtNum(item.value) }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import TIcon from './TIcon.vue'
import EChartBox from './EChartBox.vue'
import { fmtNum, fmtPct } from '../utils/number'

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  summaryText: { type: String, default: '' },
  kind: { type: String, default: 'bar' }, // 'bar' | 'donut'
  items: { type: Array, required: true },
  centerTotal: { type: Number, default: null },
  centerLabel: { type: String, default: '' },
  rotateX: { type: Boolean, default: true },
  chartHeight: { type: Number, default: 252 },
  themeKey: { type: String, default: 'green' },
})

function cssVar(name, fallback = '') {
  if (typeof document === 'undefined') return fallback
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback
}

const legendItems = computed(() => {
  void props.themeKey
  return props.items.map(it => ({
    ...it,
    color: cssVar(it.colorToken, '#6b707a'),
  }))
})

const chartOption = computed(() => {
  void props.themeKey
  const font = 'InterVariable, "Inter var", sans-serif'
  const textPrimary = cssVar('--text-primary', '#10141b')
  const textSecondary = cssVar('--text-secondary', '#6b707a')
  const strokeLight = cssVar('--stroke-neutral-light', '#e5e6e9')
  const bgWhite = cssVar('--bg-white', '#ffffff')
  const chartPrimary = cssVar('--chart-primary', '#0e9a62')

  const tooltipBase = {
    backgroundColor: bgWhite,
    borderColor: strokeLight,
    borderWidth: 1,
    textStyle: { color: textPrimary, fontFamily: font, fontSize: 13 },
  }

  if (props.kind === 'donut') {
    return {
      backgroundColor: 'transparent',
      tooltip: {
        ...tooltipBase,
        trigger: 'item',
        formatter: (p) =>
          `<div style="font-weight:600;margin-bottom:2px">${p.name}</div>` +
          `Số lượng: <b>${fmtNum(p.value)}</b> (${fmtPct(p.percent, 1)})`,
      },
      series: [
        {
          type: 'pie',
          radius: ['52%', '80%'],
          center: ['50%', '50%'],
          avoidLabelOverlap: true,
          itemStyle: {
            borderRadius: [4, 0],
            borderColor: bgWhite,
            borderWidth: 2,
          },
          label: {
            show: true,
            position: 'inside',
            fontFamily: font,
            fontSize: 11,
            fontWeight: 600,
            color: '#ffffff',
            formatter: (p) => (p.percent >= 7 ? fmtNum(p.value) : ''),
          },
          labelLine: { show: false },
          emphasis: {
            scale: true,
            scaleSize: 4,
          },
          data: props.items.map(it => ({
            name: it.name,
            value: it.value,
            itemStyle: { color: cssVar(it.colorToken, '#6b707a') },
          })),
        },
      ],
    }
  }

  return {
    backgroundColor: 'transparent',
    grid: {
      top: 28,
      right: 16,
      bottom: props.rotateX ? 72 : 28,
      left: props.rotateX ? 72 : 52,
      containLabel: false,
    },
    tooltip: {
      ...tooltipBase,
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params) => {
        const p = params[0]
        return `<div style="font-weight:600;margin-bottom:2px">${p.name}</div>` +
               `Sản lượng: <b>${fmtNum(p.value, { decimals: 0 })}</b>`
      },
    },
    xAxis: {
      type: 'category',
      data: props.items.map(it => it.name),
      axisLine: { lineStyle: { color: strokeLight } },
      axisTick: { show: false },
      axisLabel: {
        color: textSecondary,
        fontFamily: font,
        fontSize: 12,
        interval: 0,
        rotate: props.rotateX ? 30 : 0,
        formatter: (val) => {
          if (!props.rotateX) return val
          return val.length > 13 ? val.slice(0, 12) + '…' : val
        },
      },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        lineStyle: { color: strokeLight, type: 'dashed' },
      },
      axisLabel: {
        color: textSecondary,
        fontFamily: font,
        fontSize: 12,
        formatter: (v) => fmtNum(v),
      },
    },
    series: [
      {
        type: 'bar',
        data: props.items.map(it => it.value),
        barMaxWidth: 32,
        itemStyle: {
          color: chartPrimary,
          borderRadius: [4, 4, 0, 0],
        },
        label: {
          show: true,
          position: 'top',
          fontFamily: font,
          fontSize: 11,
          fontWeight: 600,
          color: textPrimary,
          formatter: (p) => fmtNum(p.value, { decimals: 0 }),
        },
        labelLayout: {
          hideOverlap: true,
        },
      },
    ],
  }
})
</script>

<style scoped>
.chart-card {
  display: flex;
  flex-direction: column;
  gap: var(--card-gap);
}

.chart-card__head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.chart-card__title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.chart-card__sub {
  font-size: var(--text-body);
  color: var(--text-secondary);
  line-height: var(--text-body-lh);
}

.chart-card__summary {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 2px;
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}

.summary-dot {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--icon-brand);
}

.chart-card__body {
  position: relative;
  width: 100%;
  min-width: 0;
}

.chart-card__body--donut {
  display: flex;
  align-items: center;
  justify-content: center;
}

.donut-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.donut-center__val {
  font-size: var(--text-h2);
  font-weight: var(--fw-bold);
  line-height: var(--text-h2-lh);
  color: var(--text-primary);
}

.donut-center__lbl {
  font-size: var(--text-body);
  color: var(--text-secondary);
  line-height: var(--text-body-lh);
}

.donut-legend {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px 20px;
  padding-top: 4px;
}

.donut-legend__item {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: var(--text-body);
  line-height: var(--text-body-lh);
}

.donut-legend__dot {
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  flex-shrink: 0;
}

.donut-legend__name {
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.donut-legend__val {
  color: var(--text-primary);
  font-weight: var(--fw-semibold);
  margin-left: auto;
  flex-shrink: 0;
}

@media (max-width: 640px) {
  .donut-legend {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>

<template>
  <div class="app-shell">
    <!-- Global Header -->
    <GlobalHeader
      :header-mode="headerMode"
      @open-settings="settingsOpen = true"
      @open-setup="activeView = 'setup'"
      @go-home="activeView = 'dashboard'; activeNav = 'overview'; activeTab = 'overview'"
      @toast="showToast"
    />

    <div class="body-row">
      <!-- Left Sidebar -->
      <AppSidebar
        :items="SIDEBAR_ITEMS"
        :active-id="activeNav"
        :sidebar-mode="sidebarMode"
        @nav="onSidebarNav"
      />

      <!-- Main Content -->
      <main class="main-content">
        <template v-if="activeView === 'setup'">
          <div class="sub-nav setup-header-bar">
            <button
              type="button"
              class="btn btn--text-neutral setup-back-btn"
              @click="activeView = 'dashboard'"
            >
              <TIcon name="arrow-left" :size="18" />
              <span class="h3">Thiết lập</span>
            </button>
          </div>

          <div class="content-wrapper">
            <div class="setup-grid">
              <section v-for="card in SETUP_CARDS" :key="card.id" class="card setup-card">
                <div class="setup-card__head">
                  <span class="setup-card__icon">
                    <TIcon :name="card.icon" :size="18" />
                  </span>
                  <h3 class="h3">{{ card.title }}</h3>
                </div>
                <div class="setup-card__list">
                  <button
                    v-for="item in card.items"
                    :key="item"
                    type="button"
                    class="setup-card__item"
                    @click="onSetupItemClick(item)"
                  >
                    <span>{{ item }}</span>
                  </button>
                </div>
              </section>
            </div>
          </div>
        </template>

        <template v-else>
          <!-- Sub-navigation Tabs (48px height, white bg, bottom border) -->
          <div class="sub-nav">
          <div class="sub-nav__tabs" role="tablist">
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'overview'"
              class="sub-nav-tab"
              :class="{ active: activeTab === 'overview' }"
              @click="activeTab = 'overview'"
            >
              Tổng quan
            </button>
            <button
              type="button"
              role="tab"
              :aria-selected="activeTab === 'workflow'"
              class="sub-nav-tab"
              :class="{ active: activeTab === 'workflow' }"
              @click="activeTab = 'workflow'"
            >
              Quy trình
            </button>
          </div>

          <button
            type="button"
            class="btn btn--text-brand sub-nav__guide"
            @click="showToast('Mở hướng dẫn bắt đầu sử dụng phân hệ Sản xuất')"
          >
            <TIcon name="player-play" :size="16" />
            <span>Bắt đầu sử dụng</span>
          </button>
        </div>

        <!-- Scrollable Dashboard Area -->
        <div class="content-wrapper">
          <template v-if="activeTab === 'overview'">
            <!-- Filter Toolbar -->
            <div class="overview-toolbar">
              <div class="overview-toolbar__filters">
                <FilterCombobox
                  v-model="selectedUnit"
                  label="Đơn vị"
                  :options="UNIT_OPTIONS"
                />
                <FilterCombobox
                  v-model="selectedPeriod"
                  label="Thời gian"
                  :options="PERIOD_OPTIONS"
                />
                <FilterCombobox
                  v-model="selectedGroup"
                  label="Nhóm SP"
                  :options="GROUP_OPTIONS"
                />
              </div>

              <button
                type="button"
                class="btn btn--neutral"
                @click="customizeOpen = true"
              >
                <TIcon name="pencil" :size="16" />
                <span>Tùy chỉnh</span>
              </button>
            </div>

            <!-- 24-Column Dashboard Grid -->
            <div class="dashboard-grid">
              <!-- KPI Row: 3 equal cards × 8 cols = 24 cols -->
              <template v-if="isVisible('kpi')">
                <article
                  v-for="card in kpiCards"
                  :key="card.id"
                  class="card kpi-card grid-col-8"
                >
                  <div class="kpi-card__left">
                    <div class="kpi-card__title">{{ card.title }}</div>
                    <div class="kpi-card__value-row">
                      <span class="kpi-card__value tnum">{{ fmtNum(card.value) }}</span>
                      <span class="kpi-card__total tnum">/{{ fmtNum(card.total) }}</span>
                    </div>
                    <div>
                      <span class="kpi-rate-pill tnum">
                        Tỷ lệ {{ fmtPct(card.rate, card.rate % 1 !== 0 ? 1 : 0) }}
                      </span>
                    </div>
                  </div>
                  <div class="kpi-icon-badge" :class="`kpi-icon-badge--${card.theme}`">
                    <TIcon :name="card.icon" :size="22" :stroke-width="1.75" />
                  </div>
                </article>
              </template>

              <!-- 2 Independent Vertical Columns (Masonry Stack — 16px fixed gap, zero dead whitespace) -->
              <div class="grid-col-12 card-stack">
                <ChartCard
                  v-if="isVisible('top-output')"
                  title="Top 10 SP có sản lượng cao nhất"
                  :subtitle="filterSubtitle"
                  kind="bar"
                  :items="scaledTopProducts"
                  :rotate-x="true"
                  :chart-height="264"
                  :theme-key="theme"
                />

                <ChartCard
                  v-if="isVisible('output-unit')"
                  title="Sản lượng SX theo đơn vị"
                  :subtitle="filterSubtitle"
                  :summary-text="`Tổng ${fmtNum(totalOutputSummary)} sản phẩm`"
                  kind="bar"
                  :items="scaledOutputByUnit"
                  :rotate-x="true"
                  :chart-height="244"
                  :theme-key="theme"
                />

                <ChartCard
                  v-if="isVisible('output-time')"
                  title="Sản lượng SX theo thời gian"
                  :subtitle="filterSubtitle"
                  :summary-text="`Tổng ${fmtNum(totalOutputSummary)} sản phẩm`"
                  kind="bar"
                  :items="scaledOutputByMonth"
                  :rotate-x="false"
                  :chart-height="240"
                  :theme-key="theme"
                />

                <SummaryTableCard
                  v-if="isVisible('top-defect')"
                  title="Top 10 Sản phẩm có tỷ lệ lỗi cao nhất"
                  :subtitle="filterSubtitle"
                  :columns="defectColumns"
                  :rows="TOP_DEFECT_PRODUCTS"
                  @row-click="r => showToast(`Chi tiết tỷ lệ lỗi: ${r.name} (${fmtNum(r.rate, { decimals: 2 })}%)`)"
                />

                <SummaryTableCard
                  v-if="isVisible('expired')"
                  title="Hàng hóa quá hạn sử dụng"
                  :subtitle="`Nhóm SP: ${groupLabel}`"
                  :columns="inventoryColumns"
                  :rows="EXPIRED_ITEMS"
                  :show-tools="true"
                  @refresh="showToast('Đã làm mới danh sách hàng hóa quá hạn sử dụng')"
                  @filter="showToast('Mở bộ lọc hàng hóa quá hạn sử dụng')"
                  @row-click="r => showToast(`${r.name} — Lô ${r.lot} (HSD: ${r.expiry})`)"
                />
              </div>

              <div class="grid-col-12 card-stack">
                <ChartCard
                  v-if="isVisible('order-status')"
                  title="Lệnh sản xuất theo trạng thái"
                  :subtitle="filterSubtitle"
                  kind="donut"
                  :items="scaledOrderStatus"
                  :center-total="orderStatusTotal"
                  center-label="Lệnh sản xuất"
                  :chart-height="210"
                  :theme-key="theme"
                />

                <ChartCard
                  v-if="isVisible('output-stage')"
                  title="Sản lượng SX theo công đoạn"
                  :subtitle="filterSubtitle"
                  :summary-text="`Tổng ${fmtNum(totalOutputSummary)} sản phẩm`"
                  kind="bar"
                  :items="scaledOutputByStage"
                  :rotate-x="true"
                  :chart-height="244"
                  :theme-key="theme"
                />

                <ChartCard
                  v-if="isVisible('defect-group')"
                  title="Tỷ lệ lỗi theo nhóm"
                  :subtitle="filterSubtitle"
                  kind="donut"
                  :items="scaledDefectGroup"
                  :center-total="defectGroupTotal"
                  center-label="Nhóm lỗi"
                  :chart-height="208"
                  :theme-key="theme"
                />

                <SummaryTableCard
                  v-if="isVisible('expiring-soon')"
                  title="Hàng hóa sắp hết hạn trong 5 ngày"
                  :subtitle="`Nhóm SP: ${groupLabel}`"
                  :columns="inventoryColumns"
                  :rows="EXPIRING_SOON_ITEMS"
                  :show-tools="true"
                  @refresh="showToast('Đã làm mới danh sách hàng hóa sắp hết hạn')"
                  @filter="showToast('Mở bộ lọc hàng hóa sắp hết hạn')"
                  @row-click="r => showToast(`${r.name} — Lô ${r.lot} (HSD: ${r.expiry})`)"
                />

                <ChartCard
                  v-if="isVisible('stop-reason')"
                  title="Tỷ lệ lý do dừng công việc"
                  :subtitle="`Thời gian: ${periodLabel}   Nhóm năng lực: Tất cả`"
                  kind="donut"
                  :items="scaledStopReason"
                  :center-total="stopReasonTotal"
                  center-label="Lượt dừng"
                  :chart-height="210"
                  :theme-key="theme"
                />
              </div>
            </div>
          </template>

          <!-- Workflow Tab View -->
          <template v-else>
            <div class="card workflow-card">
              <div class="workflow-card__head">
                <h2 class="h2">Quy trình nghiệp vụ Sản xuất</h2>
                <p class="workflow-card__desc">
                  Luồng thực hiện khép kín từ tiếp nhận đơn đặt hàng đến kiểm tra chất lượng và nhập kho thành phẩm.
                </p>
              </div>
              <div class="workflow-steps">
                <div v-for="(step, i) in workflowSteps" :key="step.title" class="workflow-step">
                  <div class="workflow-step__num">{{ i + 1 }}</div>
                  <div class="workflow-step__icon" :class="`kpi-icon-badge--${step.tone}`">
                    <TIcon :name="step.icon" :size="20" />
                  </div>
                  <div class="workflow-step__title">{{ step.title }}</div>
                  <div class="workflow-step__sub">{{ step.desc }}</div>
                </div>
              </div>
            </div>
          </template>
        </div>
        </template>
      </main>
    </div>

    <!-- Settings Dialog -->
    <ThemeSettingsDialog
      v-model="settingsOpen"
      v-model:theme="theme"
      v-model:header-mode="headerMode"
      v-model:sidebar-mode="sidebarMode"
      v-model:density="density"
    />

    <!-- Customize Widgets Dialog -->
    <CustomizeWidgetsDialog
      v-model="customizeOpen"
      :widgets="WIDGET_CATALOG"
      v-model:visible-ids="visibleWidgets"
    />

    <!-- MDS Toast (Top Center) -->
    <Teleport to="body">
      <div v-if="toastMsg" class="mds-toast" role="status" aria-live="polite">
        <TIcon name="circle-check" :size="18" class="mds-toast__icon" />
        <span class="mds-toast__text">{{ toastMsg }}</span>
        <button type="button" class="mds-toast__close" aria-label="Đóng" @click="toastMsg = ''">
          <TIcon name="x" :size="16" />
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import TIcon from './components/TIcon.vue'
import GlobalHeader from './components/GlobalHeader.vue'
import AppSidebar from './components/AppSidebar.vue'
import FilterCombobox from './components/FilterCombobox.vue'
import ChartCard from './components/ChartCard.vue'
import SummaryTableCard from './components/SummaryTableCard.vue'
import ThemeSettingsDialog from './components/ThemeSettingsDialog.vue'
import CustomizeWidgetsDialog from './components/CustomizeWidgetsDialog.vue'
import { fmtNum, fmtPct } from './utils/number'
import {
  SIDEBAR_ITEMS,
  UNIT_OPTIONS,
  PERIOD_OPTIONS,
  GROUP_OPTIONS,
  KPI_CARDS_BY_PERIOD,
  TOP_OUTPUT_PRODUCTS,
  ORDER_STATUS_DATA,
  OUTPUT_BY_UNIT,
  OUTPUT_BY_STAGE,
  OUTPUT_BY_MONTH,
  DEFECT_BY_GROUP,
  TOP_DEFECT_PRODUCTS,
  EXPIRING_SOON_ITEMS,
  EXPIRED_ITEMS,
  STOP_REASON_DATA,
  SETUP_CARDS,
} from './data/overviewData'

const theme = ref('green')
const headerMode = ref('color')
const sidebarMode = ref('light')
const density = ref('standard')

watch([theme, density], () => {
  document.documentElement.setAttribute('data-theme', theme.value)
  document.documentElement.setAttribute('data-density', density.value)
}, { immediate: true })

const activeNav = ref('overview')
const activeTab = ref('overview')
const activeView = ref('dashboard')
const settingsOpen = ref(false)
const customizeOpen = ref(false)

const selectedUnit = ref('all')
const selectedPeriod = ref('year')
const selectedGroup = ref('all')

const WIDGET_CATALOG = [
  { id: 'kpi', title: 'Thẻ chỉ số KPI (Đơn, LSX, Sản lượng chưa SX)' },
  { id: 'top-output', title: 'Top 10 SP có sản lượng cao nhất' },
  { id: 'order-status', title: 'Lệnh sản xuất theo trạng thái' },
  { id: 'output-unit', title: 'Sản lượng SX theo đơn vị' },
  { id: 'output-stage', title: 'Sản lượng SX theo công đoạn' },
  { id: 'output-time', title: 'Sản lượng SX theo thời gian' },
  { id: 'defect-group', title: 'Tỷ lệ lỗi theo nhóm' },
  { id: 'top-defect', title: 'Top 10 Sản phẩm có tỷ lệ lỗi cao nhất' },
  { id: 'expiring-soon', title: 'Hàng hóa sắp hết hạn trong 5 ngày' },
  { id: 'expired', title: 'Hàng hóa quá hạn sử dụng' },
  { id: 'stop-reason', title: 'Tỷ lệ lý do dừng công việc' },
]

const visibleWidgets = ref(WIDGET_CATALOG.map(w => w.id))
const isVisible = (id) => visibleWidgets.value.includes(id)

const periodLabel = computed(() => {
  const f = PERIOD_OPTIONS.find(o => o.value === selectedPeriod.value)
  return f ? f.label : 'Năm nay'
})

const groupLabel = computed(() => {
  const f = GROUP_OPTIONS.find(o => o.value === selectedGroup.value)
  return f ? f.label : 'Tất cả'
})

const filterSubtitle = computed(() => `Thời gian: ${periodLabel.value}   Nhóm SP: ${groupLabel.value}`)

const scaleFactor = computed(() => {
  const periodFactor = { year: 1, quarter: 0.35, month: 0.14, week: 0.04 }[selectedPeriod.value] ?? 1
  const groupFactor = { all: 1, pvc: 0.45, hdpe: 0.28, pk: 0.17, van: 0.1 }[selectedGroup.value] ?? 1
  const unitFactor = { all: 1, 'nm-mb': 0.38, 'nm-hn': 0.34, 'nm-hp': 0.28 }[selectedUnit.value] ?? 1
  return periodFactor * groupFactor * unitFactor
})

function scaleItems(arr) {
  const f = scaleFactor.value
  return arr.map(it => ({
    ...it,
    value: Math.max(1, Math.round(it.value * f)),
  }))
}

const kpiCards = computed(() => KPI_CARDS_BY_PERIOD[selectedPeriod.value] || KPI_CARDS_BY_PERIOD.year)
const scaledTopProducts = computed(() => scaleItems(TOP_OUTPUT_PRODUCTS))
const scaledOrderStatus = computed(() => scaleItems(ORDER_STATUS_DATA))
const scaledOutputByUnit = computed(() => scaleItems(OUTPUT_BY_UNIT))
const scaledOutputByStage = computed(() => scaleItems(OUTPUT_BY_STAGE))
const scaledOutputByMonth = computed(() => scaleItems(OUTPUT_BY_MONTH))
const scaledDefectGroup = computed(() => scaleItems(DEFECT_BY_GROUP))
const scaledStopReason = computed(() => scaleItems(STOP_REASON_DATA))

const orderStatusTotal = computed(() => scaledOrderStatus.value.reduce((s, i) => s + i.value, 0))
const defectGroupTotal = computed(() => scaledDefectGroup.value.reduce((s, i) => s + i.value, 0))
const stopReasonTotal = computed(() => scaledStopReason.value.reduce((s, i) => s + i.value, 0))
const totalOutputSummary = computed(() => Math.round(36000 * scaleFactor.value))

const defectColumns = [
  { key: 'stt', label: 'STT', align: 'center', width: '50px' },
  { key: 'name', label: 'Tên sản phẩm', type: 'product' },
  { key: 'rate', label: 'Tỷ lệ lỗi (%)', type: 'number', decimals: 2, align: 'right', width: '112px' },
]

const inventoryColumns = [
  { key: 'name', label: 'Tên hàng hóa', type: 'product' },
  { key: 'expiry', label: 'Hạn sử dụng', width: '98px' },
  { key: 'lot', label: 'Số lô', width: '78px' },
  { key: 'qty', label: 'Số lượng', type: 'number', decimals: 0, align: 'right', width: '82px' },
]

const workflowSteps = [
  { title: 'Đơn đặt hàng', desc: 'Tiếp nhận nhu cầu & lịch giao hàng', icon: 'shopping-cart', tone: 'brand' },
  { title: 'Kế hoạch sản xuất', desc: 'Hoạch định NVL, công suất & lệnh SX', icon: 'calendar-stats', tone: 'accent' },
  { title: 'Điều phối & thực thi', desc: 'Phân bổ tổ đội, ghi nhận tiến độ', icon: 'adjustments-horizontal', tone: 'warning' },
  { title: 'Kiểm tra chất lượng', desc: 'Kiểm định KCS & xử lý sản phẩm lỗi', icon: 'clipboard-check', tone: 'info' },
  { title: 'Nhập kho thành phẩm', desc: 'Đóng gói, cấp mã lô & nhập kho', icon: 'building-warehouse', tone: 'success' },
]

const toastMsg = ref('')
let toastTimer = null

function showToast(msg) {
  toastMsg.value = msg
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMsg.value = ''
  }, 3000)
}

function findSidebarLabel(items, targetId) {
  for (const item of items) {
    if (item.id === targetId) return item.label
    if (item.children) {
      const found = findSidebarLabel(item.children, targetId)
      if (found) return found
    }
    if (item.flyoutColumns) {
      for (const col of item.flyoutColumns) {
        const found = findSidebarLabel(col.items, targetId)
        if (found) return found
      }
    }
  }
  return ''
}

function onSidebarNav(id) {
  activeView.value = 'dashboard'
  activeNav.value = id
  if (id === 'overview') {
    activeTab.value = 'overview'
    return
  }
  const label = findSidebarLabel(SIDEBAR_ITEMS, id)
  if (label) {
    showToast(`Đang xem phân hệ: ${label}`)
  }
}

function onSetupItemClick(item) {
  showToast(`Đang mở thiết lập: ${item}`)
}
</script>

<style scoped>
/* ── Sub-navigation Tabs (48px fixed height, inside main-content) ── */
.sub-nav {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  height: 48px;
  padding: 0 16px;
  background: var(--bg-white);
  border-bottom: 1px solid var(--stroke-neutral-light);
  flex-shrink: 0;
  gap: 16px;
  min-width: 0;
  overflow: hidden;
}

.sub-nav__tabs {
  display: flex;
  align-items: flex-end;
  height: 100%;
  gap: 4px;
}

.sub-nav-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: var(--tab-h);
  padding: 0 var(--tab-px);
  margin-bottom: -1px;
  border-radius: var(--radius-default) var(--radius-default) 0 0;
  border: none;
  border-bottom: 2px solid transparent;
  background: transparent;
  color: var(--text-primary);
  font-size: var(--text-body);
  font-weight: var(--fw-regular);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.sub-nav-tab:hover {
  background: var(--bg-brand-light);
}

.sub-nav-tab.active {
  color: var(--text-brand);
  font-weight: var(--fw-bold);
  border-bottom-color: var(--stroke-brand);
  background: var(--bg-white);
}

.sub-nav__guide {
  align-self: center;
}

/* ── System Setup Screen ── */
.setup-header-bar {
  align-items: center;
}
.setup-back-btn {
  padding: 0 6px;
}
.setup-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--card-col-gap);
  align-items: start;
}
.setup-card {
  display: flex;
  flex-direction: column;
  gap: var(--card-gap);
}
.setup-card:nth-child(-n + 4) {
  align-self: stretch;
}
.setup-card__head {
  display: flex;
  align-items: center;
  gap: 8px;
}
.setup-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--icon-brand);
  flex-shrink: 0;
}
.setup-card__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-left: 18px;
}
.setup-card__item {
  display: flex;
  align-items: center;
  min-height: 30px;
  padding: 4px 8px;
  border: none;
  border-radius: var(--radius-inner);
  background: transparent;
  color: var(--text-primary);
  font-size: var(--text-body);
  text-align: left;
  cursor: pointer;
  transition: background 150ms cubic-bezier(0.2, 0, 0, 1), color 150ms cubic-bezier(0.2, 0, 0, 1);
}
.setup-card__item:hover {
  background: var(--bg-brand-light);
  color: var(--text-brand);
}

@media (max-width: 1200px) {
  .setup-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .setup-card:nth-child(-n + 4) {
    align-self: start;
  }
}
@media (max-width: 680px) {
  .setup-grid {
    grid-template-columns: 1fr;
  }
}

/* ── Filter Toolbar ── */
.overview-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--gap-control);
  flex-wrap: wrap;
}

.overview-toolbar__filters {
  display: flex;
  align-items: center;
  gap: var(--gap-control);
  flex-wrap: wrap;
  min-width: 0;
}

/* ── Mandatory 24-Column Static Dashboard Grid ── */
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(24, minmax(0, 1fr));
  gap: var(--card-col-gap);
  align-items: start;
}

.grid-col-8 {
  grid-column: span 8;
}

.grid-col-12 {
  grid-column: span 12;
  min-width: 0;
}

.card-stack {
  display: flex;
  flex-direction: column;
  gap: var(--card-col-gap);
}

/* ── KPI Cards ── */
.kpi-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  height: 100%;
}

.kpi-card__left {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.kpi-card__title {
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  line-height: var(--text-body-lh);
  color: var(--text-secondary);
}

.kpi-card__value-row {
  display: flex;
  align-items: baseline;
  gap: 2px;
}

.kpi-card__value {
  font-size: var(--text-h1);
  font-weight: var(--fw-bold);
  line-height: var(--text-h1-lh);
  color: var(--text-primary);
}

.kpi-card__total {
  font-size: var(--text-body);
  font-weight: var(--fw-regular);
  color: var(--text-secondary);
}

.kpi-rate-pill {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  border-radius: var(--radius-default);
  background: var(--bg-success-light);
  color: var(--text-success);
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  line-height: var(--text-body-lh);
}

.kpi-icon-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-default);
  flex-shrink: 0;
}

.kpi-icon-badge :deep(svg) {
  fill: none;
}

.kpi-icon-badge--accent  { background: var(--bg-accent-light);  color: var(--icon-accent); }
.kpi-icon-badge--warning { background: var(--bg-warning-light); color: var(--icon-warning); }
.kpi-icon-badge--danger  { background: var(--bg-danger-light);  color: var(--icon-danger); }
.kpi-icon-badge--brand   { background: var(--bg-brand-light);   color: var(--icon-brand); }
.kpi-icon-badge--info    { background: var(--bg-info-light);    color: var(--icon-info); }
.kpi-icon-badge--success { background: var(--bg-success-light); color: var(--icon-success); }

/* ── Workflow Tab ── */
.workflow-card {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.workflow-card__head {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.workflow-card__desc {
  color: var(--text-secondary);
}

.workflow-steps {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--card-col-gap);
}

.workflow-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 16px;
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default);
  background: var(--bg-white);
}

.workflow-step__num {
  position: absolute;
  top: 12px;
  right: 12px;
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  color: var(--text-hint);
}

.workflow-step__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-default);
}

.workflow-step__title {
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}

.workflow-step__sub {
  font-size: var(--text-body);
  color: var(--text-secondary);
}

/* ── MDS Toast (Top Center) ── */
.mds-toast {
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding: 6px 12px;
  border-radius: var(--radius-dialog);
  background: var(--bg-success);
  color: var(--text-white);
  box-shadow: var(--shadow-popover);
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
}

.mds-toast__icon {
  color: var(--icon-white);
}

.mds-toast__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: none;
  border-radius: var(--radius-sm);
  background: transparent;
  color: var(--icon-white);
  cursor: pointer;
}
.mds-toast__close:hover {
  background: var(--alpha-white-200);
}

/* ── Responsive Breakpoints ── */
@media (max-width: 1120px) {
  .grid-col-12 {
    grid-column: span 24;
  }
  .workflow-steps {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .grid-col-8 {
    grid-column: span 24;
  }
  .workflow-steps {
    grid-template-columns: 1fr;
  }
}
</style>

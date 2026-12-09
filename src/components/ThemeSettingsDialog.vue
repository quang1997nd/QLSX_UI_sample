<template>
  <Teleport to="body">
    <div v-if="modelValue" class="dialog-overlay" @click.self="close">
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div class="dialog__header">
          <h2 id="settings-title" class="h2">Thiết lập màu sắc và hiển thị</h2>
          <button
            type="button"
            class="btn-icon"
            aria-label="Đóng"
            @click="close"
          >
            <TIcon name="x" :size="20" />
          </button>
        </div>

        <div class="dialog__body">
          <!-- Theme Colors -->
          <div class="setting-section">
            <div class="setting-label">Màu chủ đề</div>
            <div class="theme-swatches">
              <button
                v-for="t in THEMES"
                :key="t.id"
                type="button"
                class="theme-swatch"
                :class="{ 'theme-swatch--active': theme === t.id }"
                :title="t.label"
                @click="emit('update:theme', t.id)"
              >
                <span class="theme-swatch__dot" :style="{ background: t.color }">
                  <TIcon v-if="theme === t.id" name="check" :size="14" class="theme-swatch__check" />
                </span>
                <span class="theme-swatch__name">{{ t.label }}</span>
              </button>
            </div>
          </div>

          <!-- Header Mode -->
          <div class="setting-section">
            <div class="setting-label">Thanh tiêu đề</div>
            <div class="choice-row">
              <button
                type="button"
                class="choice-pill"
                :class="{ 'choice-pill--active': headerMode === 'color' }"
                @click="selectHeaderMode('color')"
              >
                Màu chủ đề
              </button>
              <button
                type="button"
                class="choice-pill"
                :class="{ 'choice-pill--active': headerMode === 'light' }"
                @click="selectHeaderMode('light')"
              >
                Nền trắng
              </button>
            </div>
          </div>

          <!-- Sidebar Mode -->
          <div class="setting-section">
            <div class="setting-label">Thanh điều hướng trái</div>
            <div class="choice-row">
              <button
                type="button"
                class="choice-pill"
                :class="{ 'choice-pill--active': sidebarMode === 'light' }"
                @click="emit('update:sidebarMode', 'light')"
              >
                Nền sáng
              </button>
              <button
                type="button"
                class="choice-pill"
                :class="{
                  'choice-pill--active': sidebarMode === 'dark',
                  'choice-pill--disabled': headerMode === 'color',
                }"
                :disabled="headerMode === 'color'"
                :title="headerMode === 'color' ? 'Chỉ dùng được khi Thanh tiêu đề là Nền trắng' : ''"
                @click="emit('update:sidebarMode', 'dark')"
              >
                Nền tối
              </button>
            </div>
            <p v-if="headerMode === 'color'" class="setting-hint">
              Nền tối chỉ khả dụng khi Thanh tiêu đề dùng Nền trắng.
            </p>
          </div>

          <!-- Density Mode (Vietnamese names strictly: Nhỏ / Trung bình / Rộng) -->
          <div class="setting-section">
            <div class="setting-label">Mật độ hiển thị</div>
            <div class="choice-row">
              <button
                v-for="d in DENSITIES"
                :key="d.id"
                type="button"
                class="choice-pill"
                :class="{ 'choice-pill--active': density === d.id }"
                @click="emit('update:density', d.id)"
              >
                {{ d.label }}
              </button>
            </div>
          </div>
        </div>

        <div class="dialog__footer">
          <button type="button" class="btn btn--primary" @click="close">Xong</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import TIcon from './TIcon.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  theme: { type: String, default: 'green' },
  headerMode: { type: String, default: 'color' },
  sidebarMode: { type: String, default: 'light' },
  density: { type: String, default: 'standard' },
})

const emit = defineEmits([
  'update:modelValue',
  'update:theme',
  'update:headerMode',
  'update:sidebarMode',
  'update:density',
])

const THEMES = [
  { id: 'green', label: 'Xanh lá', color: '#0e9a62' },
  { id: 'blue', label: 'Xanh dương', color: '#245fdf' },
  { id: 'teal', label: 'Xanh ngọc', color: '#0e9384' },
  { id: 'cyan', label: 'Xanh lơ', color: '#00a2cf' },
  { id: 'indigo', label: 'Chàm', color: '#4155f5' },
  { id: 'purple', label: 'Tím', color: '#744ec7' },
  { id: 'pink', label: 'Hồng', color: '#c64691' },
  { id: 'red', label: 'Đỏ', color: '#c34266' },
  { id: 'orange', label: 'Cam', color: '#ea580c' },
  { id: 'blue-gray', label: 'Xám xanh', color: '#4e5ba6' },
]

const DENSITIES = [
  { id: 'compact', label: 'Nhỏ' },
  { id: 'standard', label: 'Trung bình' },
  { id: 'comfortable', label: 'Rộng' },
]

function selectHeaderMode(mode) {
  emit('update:headerMode', mode)
  if (mode === 'color' && props.sidebarMode === 'dark') {
    emit('update:sidebarMode', 'light')
  }
}

function close() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-dialog);
  background: rgba(16, 20, 27, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.dialog {
  width: 520px;
  max-width: 100%;
  max-height: 90vh;
  background: var(--bg-white);
  border-radius: var(--radius-dialog);
  box-shadow: var(--shadow-dialog);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.dialog__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 24px 16px;
  gap: 12px;
}

.dialog__body {
  padding: 0 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
}

.setting-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.setting-label {
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  color: var(--text-primary);
}

.setting-hint {
  font-size: var(--text-body);
  color: var(--text-secondary);
}

.theme-swatches {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 8px;
}

.theme-swatch {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px 4px;
  border-radius: var(--radius-default);
  border: 1px solid var(--stroke-neutral-light);
  background: var(--bg-white);
  cursor: pointer;
  color: var(--text-primary);
  font-size: var(--text-body);
  transition: background 0.15s ease, border-color 0.15s ease;
}
.theme-swatch:hover {
  background: var(--bg-brand-light);
}
.theme-swatch--active {
  border-color: var(--stroke-brand);
  background: var(--bg-brand-light);
  font-weight: var(--fw-semibold);
  color: var(--text-brand);
}

.theme-swatch__dot {
  width: 24px;
  height: 24px;
  border-radius: var(--radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.theme-swatch__check {
  color: var(--icon-white);
}
.theme-swatch__name {
  font-size: var(--text-body);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
}

.choice-row {
  display: flex;
  align-items: center;
  gap: var(--gap-control);
  flex-wrap: wrap;
}

.choice-pill {
  height: var(--btn-height);
  padding: 0 12px;
  border-radius: var(--radius-default);
  border: 1px solid var(--stroke-neutral);
  background: var(--bg-white);
  color: var(--text-primary);
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  cursor: pointer;
  transition: background 0.15s ease, border-color 0.15s ease;
}
.choice-pill:hover:not(:disabled) {
  background: var(--bg-brand-light);
}
.choice-pill--active {
  border-color: var(--stroke-brand);
  background: var(--bg-brand-light);
  color: var(--text-brand);
  font-weight: var(--fw-semibold);
}
.choice-pill--disabled {
  background: var(--bg-neutral-light);
  color: var(--text-disabled);
  border-color: var(--stroke-neutral-disable);
  cursor: not-allowed;
}

.dialog__footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control);
  padding: 12px 24px;
  background: var(--neutral-100);
  border-top: 1px solid var(--stroke-divider);
}
</style>

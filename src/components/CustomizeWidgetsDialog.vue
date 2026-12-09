<template>
  <Teleport to="body">
    <div v-if="modelValue" class="dialog-overlay" @click.self="close">
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="customize-title">
        <div class="dialog__header">
          <h2 id="customize-title" class="h2">Tùy chỉnh màn hình Tổng quan</h2>
          <button type="button" class="btn-icon" aria-label="Đóng" @click="close">
            <TIcon name="x" :size="20" />
          </button>
        </div>

        <div class="dialog__body">
          <p class="dialog__desc">Chọn các thẻ thống kê và biểu đồ hiển thị trên màn hình Tổng quan.</p>
          <div class="widget-list">
            <label
              v-for="w in widgets"
              :key="w.id"
              class="widget-row"
            >
              <input
                type="checkbox"
                class="widget-checkbox"
                :checked="visibleIds.includes(w.id)"
                @change="toggleWidget(w.id)"
              />
              <span class="widget-row__label">{{ w.title }}</span>
            </label>
          </div>
        </div>

        <div class="dialog__footer">
          <button type="button" class="btn btn--neutral" @click="resetAll">Mặc định</button>
          <button type="button" class="btn btn--primary" @click="close">Áp dụng</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import TIcon from './TIcon.vue'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  widgets: { type: Array, required: true },
  visibleIds: { type: Array, required: true },
})

const emit = defineEmits(['update:modelValue', 'update:visibleIds'])

function toggleWidget(id) {
  const next = props.visibleIds.includes(id)
    ? props.visibleIds.filter(x => x !== id)
    : [...props.visibleIds, id]
  emit('update:visibleIds', next)
}

function resetAll() {
  emit('update:visibleIds', props.widgets.map(w => w.id))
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
  width: 480px;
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
  gap: 12px;
  overflow-y: auto;
}

.dialog__desc {
  font-size: var(--text-body);
  color: var(--text-secondary);
}

.widget-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.widget-row {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  padding: 0 12px;
  border-radius: var(--radius-default);
  cursor: pointer;
  transition: background 0.15s ease;
}
.widget-row:hover {
  background: var(--bg-brand-light);
}

.widget-checkbox {
  width: 16px;
  height: 16px;
  accent-color: var(--bg-brand);
  cursor: pointer;
}

.widget-row__label {
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  color: var(--text-primary);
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

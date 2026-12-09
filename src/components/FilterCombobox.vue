<template>
  <div class="filter-cb" ref="wrapRef">
    <button
      type="button"
      class="filter-cb__trigger"
      :class="{ 'filter-cb__trigger--open': isOpen }"
      @click="toggle"
    >
      <span class="filter-cb__prefix">{{ label }}:</span>
      <span class="filter-cb__value">{{ selectedLabel }}</span>
      <TIcon name="chevron-down" :size="16" class="filter-cb__chev" />
    </button>

    <Teleport to="body">
      <div
        v-if="isOpen"
        class="dropdown-menu"
        :style="menuStyle"
      >
        <button
          v-for="opt in options"
          :key="opt.value"
          type="button"
          class="dropdown-item"
          :class="{ 'dropdown-item--active': opt.value === modelValue }"
          @click="select(opt.value)"
        >
          <span>{{ opt.label }}</span>
          <TIcon v-if="opt.value === modelValue" name="check" :size="16" class="filter-cb__check" />
        </button>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import TIcon from './TIcon.vue'

const props = defineProps({
  label: { type: String, required: true },
  modelValue: { type: String, required: true },
  options: { type: Array, required: true },
})

const emit = defineEmits(['update:modelValue'])

const isOpen = ref(false)
const wrapRef = ref(null)
const menuPos = ref({ top: 0, left: 0, minWidth: 200 })

const selectedLabel = computed(() => {
  const found = props.options.find(o => o.value === props.modelValue)
  return found ? found.label : ''
})

const menuStyle = computed(() => ({
  top: `${menuPos.value.top}px`,
  left: `${menuPos.value.left}px`,
  minWidth: `${menuPos.value.minWidth}px`,
}))

function toggle() {
  if (!isOpen.value && wrapRef.value) {
    const rect = wrapRef.value.getBoundingClientRect()
    menuPos.value = {
      top: rect.bottom + 4,
      left: Math.min(rect.left, window.innerWidth - 260),
      minWidth: Math.max(rect.width, 200),
    }
  }
  isOpen.value = !isOpen.value
}

function select(val) {
  emit('update:modelValue', val)
  isOpen.value = false
}

function onDocClick(e) {
  if (wrapRef.value && !wrapRef.value.contains(e.target)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onDocClick))
onUnmounted(() => document.removeEventListener('click', onDocClick))
</script>

<style scoped>
.filter-cb {
  position: relative;
  min-width: 0;
}

.filter-cb__trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: var(--input-height);
  max-width: 290px;
  padding: 0 10px 0 12px;
  background: var(--bg-white);
  border: 1px solid var(--stroke-neutral);
  border-radius: var(--radius-default);
  color: var(--text-primary);
  font-size: var(--text-body);
  line-height: var(--text-body-lh);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.filter-cb__trigger:hover {
  background: var(--bg-brand-light);
  border-color: var(--stroke-brand-light);
}

.filter-cb__trigger--open {
  border-color: var(--stroke-brand);
  background: var(--bg-white);
}

.filter-cb__prefix {
  color: var(--text-secondary);
  flex-shrink: 0;
}

.filter-cb__value {
  color: var(--text-primary);
  font-weight: var(--fw-medium);
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.filter-cb__chev {
  color: var(--icon-neutral);
  flex-shrink: 0;
}

.filter-cb__check {
  margin-left: auto;
  color: var(--icon-brand);
}
</style>

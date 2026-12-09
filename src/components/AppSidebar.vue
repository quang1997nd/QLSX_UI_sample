<template>
  <div class="sidebar-host" :class="{ 'sidebar-host--expanded': isExpanded }">
    <aside
      ref="sidebarEl"
      class="sidebar"
      :class="{
        'expanded': isExpanded,
        'sidebar--dark': sidebarMode === 'dark',
      }"
    >
      <div ref="innerEl" class="sidebar-inner" @scroll="onSidebarScroll">
        <nav class="sidebar-nav" aria-label="Điều hướng phân hệ">
          <template v-for="item in items" :key="item.id">
            <div v-if="item.divider" class="sidebar-divider" role="separator"></div>

            <div v-else class="sidebar-group">
              <button
                type="button"
                class="sidebar-item"
                :class="{
                  active: activeId === item.id,
                  'sidebar-item--parent-active': isParentActive(item),
                  'sidebar-item--flyout-open': activeFlyout?.parentId === item.id,
                }"
                :aria-expanded="item.children ? String(isExpanded && Boolean(openGroups[item.id])) : undefined"
                @click="onItemClick($event, item)"
                @mouseenter="onTopItemMouseEnter($event, item)"
                @mouseleave="onTopItemMouseLeave(item)"
                @focus="onTopItemFocus($event, item)"
                @blur="hideTooltip"
              >
                <span class="sidebar-item__icon-box" aria-hidden="true">
                  <span
                    class="sidebar-item__icon"
                    :style="iconMaskStyle(item.iconSrc)"
                  ></span>
                </span>
                <span class="sidebar-item__content">
                  <span class="sidebar-item__label">{{ item.label }}</span>
                  <TIcon
                    v-if="item.children || item.hasChildren"
                    name="chevron-down"
                    :size="16"
                    class="sidebar-item__chev"
                    :class="{ 'sidebar-item__chev--open': item.children && openGroups[item.id] }"
                  />
                  <TIcon
                    v-else-if="item.arrowRight"
                    name="chevron-right"
                    :size="16"
                    class="sidebar-item__chev"
                  />
                </span>
              </button>

              <!-- Accordion children (kept mounted for smooth grid-row collapse without reflow) -->
              <div
                v-if="item.children"
                class="sidebar-subnav-wrap"
                :class="{ 'sidebar-subnav-wrap--open': isExpanded && openGroups[item.id] }"
                :aria-hidden="!isExpanded || !openGroups[item.id]"
              >
                <div class="sidebar-subnav">
                  <button
                    v-for="child in item.children"
                    :key="child.id"
                    type="button"
                    class="sidebar-subitem"
                    :class="{
                      active: activeId === child.id,
                      'sidebar-subitem--parent-active': isChildParentActive(child),
                      'sidebar-subitem--flyout-open': activeFlyout?.parentId === child.id,
                    }"
                    :title="child.label"
                    :tabindex="isExpanded && openGroups[item.id] ? 0 : -1"
                    @click="onSubItemClick($event, child)"
                    @mouseenter="onSubItemMouseEnter($event, child)"
                    @mouseleave="onFlyoutTriggerLeave(child.id)"
                  >
                    <span class="sidebar-subitem__label">{{ child.label }}</span>
                    <TIcon
                      v-if="child.children"
                      name="chevron-right"
                      :size="15"
                      class="sidebar-subitem__chev"
                    />
                  </button>
                </div>
              </div>
            </div>
          </template>
        </nav>
      </div>

      <button
        type="button"
        class="btn-collapse"
        :title="collapseBtnTitle"
        :aria-label="collapseBtnTitle"
        @click="toggleSidebar"
      >
        <span
          class="btn-collapse__icon"
          :class="{ 'btn-collapse__icon--flipped': !isExpanded }"
          :style="iconMaskStyle(collapseIcon)"
          aria-hidden="true"
        ></span>
      </button>
    </aside>

    <!-- Collapsed Icon Tooltip (~100ms hover delay) -->
    <Teleport to="body">
      <Transition name="sidebar-tooltip">
        <div
          v-if="tooltip && !isExpanded"
          class="sidebar-tooltip"
          :class="{ 'sidebar-tooltip--dark': sidebarMode === 'dark' }"
          role="tooltip"
          :style="{ top: `${tooltip.top}px`, left: `${tooltip.left}px` }"
        >
          {{ tooltip.label }}
        </div>
      </Transition>
    </Teleport>

    <!-- 3rd-level Submenu Flyout & Mega-Flyout (Danh mục khác) -->
    <Teleport to="body">
      <Transition name="sidebar-flyout">
        <div
          v-if="activeFlyout"
          ref="flyoutEl"
          class="sidebar-flyout"
          :class="{
            'sidebar-flyout--mega': activeFlyout.type === 'mega',
            'sidebar-flyout--dark': sidebarMode === 'dark',
          }"
          :style="{ top: `${activeFlyout.top}px`, left: `${activeFlyout.left}px` }"
          @mouseenter="cancelFlyoutClose"
          @mouseleave="scheduleFlyoutClose"
        >
          <template v-if="activeFlyout.type === 'mega'">
            <div class="sidebar-mega-grid">
              <div
                v-for="col in activeFlyout.item.flyoutColumns"
                :key="col.title"
                class="sidebar-mega-col"
              >
                <div class="sidebar-mega-col__title">{{ col.title }}</div>
                <div class="sidebar-mega-col__list">
                  <button
                    v-for="entry in col.items"
                    :key="entry.id"
                    type="button"
                    class="sidebar-flyout-item"
                    :class="{ active: activeId === entry.id }"
                    @click="selectFlyoutLeaf(entry.id)"
                  >
                    <span>{{ entry.label }}</span>
                  </button>
                </div>
              </div>
            </div>
          </template>

          <template v-else>
            <div class="sidebar-flyout-list">
              <button
                v-for="leaf in activeFlyout.item.children"
                :key="leaf.id"
                type="button"
                class="sidebar-flyout-item"
                :class="{ active: activeId === leaf.id }"
                @click="selectFlyoutLeaf(leaf.id)"
              >
                <span>{{ leaf.label }}</span>
              </button>
            </div>
          </template>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup>
import { ref, reactive, computed, nextTick, onMounted, onUnmounted } from 'vue'
import TIcon from './TIcon.vue'
import collapseIcon from '../assets/figma/sidebar/collapse.svg'

const props = defineProps({
  items: { type: Array, required: true },
  activeId: { type: String, default: 'overview' },
  sidebarMode: { type: String, default: 'light' },
})

const emit = defineEmits(['nav'])

const isExpanded = ref(true)
const openGroups = reactive({ plan: false })
const sidebarEl = ref(null)
const innerEl = ref(null)
const flyoutEl = ref(null)

const isMac = typeof navigator !== 'undefined' && /mac/i.test(navigator.platform || navigator.userAgent || '')
const shortcutHint = isMac ? 'Cmd+B' : 'Ctrl+B'
const collapseBtnTitle = computed(() =>
  isExpanded.value
    ? `Thu gọn thanh bên (${shortcutHint})`
    : `Mở rộng thanh bên (${shortcutHint})`
)

// Tooltip state (collapsed mode only, ~100ms delay)
const tooltip = ref(null)
let tooltipTimer = null

// Flyout state (3rd-level submenus & Danh mục khác mega-flyout)
const activeFlyout = ref(null)
let flyoutCloseTimer = null

function iconMaskStyle(src) {
  return { '--icon-mask': `url("${src}")` }
}

function hasActiveInList(list, targetId) {
  if (!Array.isArray(list)) return false
  return list.some(entry => entry.id === targetId || hasActiveInList(entry.children, targetId))
}

function isParentActive(item) {
  if (hasActiveInList(item.children, props.activeId)) return true
  if (Array.isArray(item.flyoutColumns)) {
    return item.flyoutColumns.some(col => col.items.some(entry => entry.id === props.activeId))
  }
  return false
}

function isChildParentActive(child) {
  return hasActiveInList(child.children, props.activeId)
}

function toggleSidebar() {
  hideTooltip()
  closeFlyout()
  isExpanded.value = !isExpanded.value
}

function hideTooltip() {
  clearTimeout(tooltipTimer)
  tooltipTimer = null
  tooltip.value = null
}

function scheduleTooltip(el, item) {
  if (isExpanded.value || !el || !sidebarEl.value) return
  if (activeFlyout.value?.parentId === item.id) return
  clearTimeout(tooltipTimer)
  const itemRect = el.getBoundingClientRect()
  const sidebarRect = sidebarEl.value.getBoundingClientRect()
  tooltipTimer = setTimeout(() => {
    if (isExpanded.value || activeFlyout.value?.parentId === item.id) return
    tooltip.value = {
      label: item.label,
      top: itemRect.top + itemRect.height / 2,
      left: sidebarRect.right + 8,
    }
  }, 100)
}

function cancelFlyoutClose() {
  clearTimeout(flyoutCloseTimer)
  flyoutCloseTimer = null
}

function closeFlyout() {
  cancelFlyoutClose()
  activeFlyout.value = null
}

function scheduleFlyoutClose() {
  cancelFlyoutClose()
  flyoutCloseTimer = setTimeout(() => {
    activeFlyout.value = null
  }, 120)
}

async function openFlyoutFor(el, item, type, byClick = false) {
  if (!el || !sidebarEl.value) return
  cancelFlyoutClose()
  if (type === 'mega') hideTooltip()

  const triggerRect = el.getBoundingClientRect()
  const sidebarRect = sidebarEl.value.getBoundingClientRect()
  const initialTop = Math.max(8, triggerRect.top)
  const left = sidebarRect.right + 6

  activeFlyout.value = {
    type,
    parentId: item.id,
    item,
    top: initialTop,
    left,
    byClick,
  }

  await nextTick()
  if (!flyoutEl.value || !activeFlyout.value) return
  const panelRect = flyoutEl.value.getBoundingClientRect()
  const maxTop = Math.max(8, window.innerHeight - panelRect.height - 8)
  if (activeFlyout.value.top > maxTop) {
    activeFlyout.value = {
      ...activeFlyout.value,
      top: maxTop,
    }
  }
}

function onTopItemMouseEnter(e, item) {
  if (item.flyoutColumns) {
    if (activeFlyout.value?.parentId === item.id) {
      cancelFlyoutClose()
    } else {
      openFlyoutFor(e.currentTarget, item, 'mega', false)
    }
    return
  }
  if (activeFlyout.value) {
    closeFlyout()
  }
  if (!isExpanded.value) {
    scheduleTooltip(e.currentTarget, item)
  }
}

function onTopItemMouseLeave(item) {
  hideTooltip()
  if (item.flyoutColumns && !activeFlyout.value?.byClick) {
    scheduleFlyoutClose()
  }
}

function onTopItemFocus(e, item) {
  if (!isExpanded.value && !item.flyoutColumns) {
    scheduleTooltip(e.currentTarget, item)
  }
}

function onSubItemMouseEnter(e, child) {
  if (child.children) {
    if (activeFlyout.value?.parentId === child.id) {
      cancelFlyoutClose()
    } else {
      openFlyoutFor(e.currentTarget, child, 'submenu', false)
    }
  } else if (activeFlyout.value?.type === 'submenu') {
    scheduleFlyoutClose()
  }
}

function onFlyoutTriggerLeave(id) {
  if (activeFlyout.value?.parentId === id && !activeFlyout.value?.byClick) {
    scheduleFlyoutClose()
  }
}

function onItemClick(e, item) {
  hideTooltip()

  if (item.flyoutColumns) {
    if (activeFlyout.value?.parentId === item.id && activeFlyout.value?.byClick) {
      closeFlyout()
    } else {
      openFlyoutFor(e.currentTarget, item, 'mega', true)
    }
    return
  }

  if (item.children) {
    if (!isExpanded.value) {
      isExpanded.value = true
      openGroups[item.id] = true
      return
    }
    openGroups[item.id] = !openGroups[item.id]
    return
  }

  closeFlyout()
  emit('nav', item.id)
}

function onSubItemClick(e, child) {
  if (child.children) {
    if (activeFlyout.value?.parentId === child.id && activeFlyout.value?.byClick) {
      closeFlyout()
    } else {
      openFlyoutFor(e.currentTarget, child, 'submenu', true)
    }
    return
  }
  closeFlyout()
  emit('nav', child.id)
}

function selectFlyoutLeaf(id) {
  closeFlyout()
  emit('nav', id)
}

function onSidebarScroll() {
  hideTooltip()
  if (activeFlyout.value) closeFlyout()
}

function onDocumentPointerDown(e) {
  if (!activeFlyout.value) return
  const target = e.target
  if (flyoutEl.value?.contains(target) || sidebarEl.value?.contains(target)) return
  closeFlyout()
}

function onKeyDown(e) {
  if (e.key === 'Escape') {
    hideTooltip()
    closeFlyout()
    return
  }

  if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'b') {
    const target = e.target
    if (target && (target.isContentEditable || target.tagName === 'TEXTAREA')) return
    e.preventDefault()
    toggleSidebar()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeyDown)
  document.addEventListener('pointerdown', onDocumentPointerDown)
})

onUnmounted(() => {
  hideTooltip()
  cancelFlyoutClose()
  window.removeEventListener('keydown', onKeyDown)
  document.removeEventListener('pointerdown', onDocumentPointerDown)
})
</script>

<style scoped>
.sidebar-host {
  flex-shrink: 0;
  width: var(--layout-sidebar-sm-w);
  height: 100%;
  position: relative;
  transition: width 280ms cubic-bezier(0.2, 0, 0, 1);
  will-change: width;
}

.sidebar-host--expanded {
  width: var(--layout-sidebar-w);
}

.sidebar {
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  height: 100%;
  background: var(--bg-white);
  border-right: 1px solid var(--stroke-neutral-light);
  overflow: hidden;
  z-index: 10;
  transition: background 200ms cubic-bezier(0.2, 0, 0, 1), border-color 200ms cubic-bezier(0.2, 0, 0, 1);
}

/* Dark sidebar: keep 1px transparent right border so icon X anchor stays locked */
.sidebar--dark {
  background: #1c1e26;
  border-right-color: transparent;
}

.sidebar-inner {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  /* 11px left + 6px right + 6px scrollbar gutter + 1px border = 24px -> exact 40px inner slot at 64px */
  padding: 16px 6px 52px 11px;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-gutter: stable;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar-group {
  display: flex;
  flex-direction: column;
}

.sidebar-divider {
  height: 1px;
  background: var(--stroke-divider);
  margin: 4px 8px;
  flex-shrink: 0;
}

/* Fixed 36px height independent of density per MDS rule */
.sidebar-item {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0;
  height: 36px;
  padding: 0;
  width: 100%;
  border-radius: var(--radius-default);
  border: none;
  background: transparent;
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  line-height: var(--text-body-lh);
  color: var(--text-primary);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-align: left;
  transition: background 150ms cubic-bezier(0.2, 0, 0, 1), color 150ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-item:hover,
.sidebar-item--flyout-open {
  background: var(--bg-brand-light);
}

.sidebar-item:active {
  background: var(--bg-brand-light-hover);
}

.sidebar-item.active {
  background: var(--bg-brand-light);
  color: var(--text-brand);
  font-weight: var(--fw-semibold);
}

.sidebar-item--parent-active {
  color: var(--text-brand);
}

.sidebar-item.active:hover {
  background: var(--bg-brand-light-hover);
}

/* Fixed Icon Anchor: 40px shrink-0 container anchored at X = 11px regardless of state */
.sidebar-item__icon-box {
  width: 40px;
  height: 36px;
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sidebar-item__icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  display: inline-block;
  background-color: var(--icon-neutral);
  -webkit-mask-image: var(--icon-mask);
  mask-image: var(--icon-mask);
  -webkit-mask-size: 20px 20px;
  mask-size: 20px 20px;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  transition: background-color 150ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-item.active .sidebar-item__icon,
.sidebar-item--parent-active .sidebar-item__icon {
  background-color: var(--icon-brand);
}

/* Zero Text Reflow: always nowrap + overflow hidden; fades out faster (150ms) with -4px shift */
.sidebar-item__content {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  gap: 4px;
  padding-right: 8px;
  white-space: nowrap;
  overflow: hidden;
  opacity: 0;
  transform: translateX(-4px);
  pointer-events: none;
  transition:
    opacity 150ms cubic-bezier(0.2, 0, 0, 1),
    transform 150ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar.expanded .sidebar-item__content {
  opacity: 1;
  transform: translateX(0);
  pointer-events: auto;
  transition:
    opacity 200ms cubic-bezier(0.2, 0, 0, 1) 60ms,
    transform 220ms cubic-bezier(0.2, 0, 0, 1) 40ms;
}

.sidebar-item__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-item__chev {
  color: var(--icon-neutral);
  flex-shrink: 0;
  transition: transform 200ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-item__chev--open {
  transform: rotate(180deg);
}

.sidebar-item.active .sidebar-item__chev,
.sidebar-item--parent-active .sidebar-item__chev {
  color: var(--icon-brand);
}

/* Smooth accordion wrapper (never display: none) */
.sidebar-subnav-wrap {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  pointer-events: none;
  transition:
    grid-template-rows 280ms cubic-bezier(0.2, 0, 0, 1),
    opacity 150ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-subnav-wrap--open {
  grid-template-rows: 1fr;
  opacity: 1;
  pointer-events: auto;
  transition:
    grid-template-rows 280ms cubic-bezier(0.2, 0, 0, 1),
    opacity 200ms cubic-bezier(0.2, 0, 0, 1) 40ms;
}

.sidebar-subnav {
  min-height: 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar-subitem {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 36px;
  padding: 0 8px 0 40px;
  width: 100%;
  border-radius: var(--radius-default);
  border: none;
  background: transparent;
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  line-height: var(--text-body-lh);
  color: var(--text-primary);
  cursor: pointer;
  white-space: nowrap;
  overflow: hidden;
  text-align: left;
  transition: background 150ms cubic-bezier(0.2, 0, 0, 1), color 150ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-subitem:first-child {
  margin-top: 4px;
}

.sidebar-subitem:hover,
.sidebar-subitem--flyout-open {
  background: var(--bg-brand-light);
}

.sidebar-subitem.active {
  background: var(--bg-brand-light);
  color: var(--text-brand);
  font-weight: var(--fw-semibold);
}

.sidebar-subitem--parent-active {
  color: var(--text-brand);
  font-weight: var(--fw-semibold);
}

.sidebar-subitem__label {
  flex: 1;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-subitem__chev {
  color: var(--icon-neutral);
  flex-shrink: 0;
}

.sidebar-subitem.active .sidebar-subitem__chev,
.sidebar-subitem--parent-active .sidebar-subitem__chev {
  color: var(--icon-brand);
}

/* Dark sidebar states */
.sidebar--dark .sidebar-divider {
  background: rgba(255, 255, 255, 0.12);
}
.sidebar--dark .sidebar-item,
.sidebar--dark .sidebar-subitem {
  color: rgba(255, 255, 255, 0.85);
}
.sidebar--dark .sidebar-item__icon {
  background-color: rgba(255, 255, 255, 0.75);
}
.sidebar--dark .sidebar-item__chev,
.sidebar--dark .sidebar-subitem__chev {
  color: rgba(255, 255, 255, 0.65);
}
.sidebar--dark .sidebar-item:hover,
.sidebar--dark .sidebar-item--flyout-open,
.sidebar--dark .sidebar-subitem:hover,
.sidebar--dark .sidebar-subitem--flyout-open {
  background: rgba(255, 255, 255, 0.08);
}
.sidebar--dark .sidebar-item.active,
.sidebar--dark .sidebar-subitem.active {
  background: rgba(255, 255, 255, 0.16);
  color: var(--text-white);
  position: relative;
}
.sidebar--dark .sidebar-item.active::before,
.sidebar--dark .sidebar-subitem.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 6px;
  bottom: 6px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: var(--bg-brand);
}
.sidebar--dark .sidebar-item.active .sidebar-item__icon,
.sidebar--dark .sidebar-item--parent-active .sidebar-item__icon {
  background-color: var(--icon-white);
}
.sidebar--dark .sidebar-item--parent-active,
.sidebar--dark .sidebar-subitem--parent-active {
  color: var(--text-white);
}

/* Collapse button anchored bottom-right matching Figma 6186:50084 */
.btn-collapse {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 36px;
  height: 36px;
  background: var(--bg-white);
  border: none;
  border-top: 1px solid var(--stroke-neutral-light);
  border-left: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default) 0 0 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--icon-neutral);
  transition:
    width 280ms cubic-bezier(0.2, 0, 0, 1),
    border-radius 280ms cubic-bezier(0.2, 0, 0, 1),
    border-left-color 200ms cubic-bezier(0.2, 0, 0, 1),
    background 150ms cubic-bezier(0.2, 0, 0, 1);
}

.btn-collapse:hover {
  background: var(--bg-neutral-light);
}

.btn-collapse__icon {
  width: 20px;
  height: 20px;
  display: inline-block;
  background-color: var(--icon-neutral);
  -webkit-mask-image: var(--icon-mask);
  mask-image: var(--icon-mask);
  -webkit-mask-size: 20px 20px;
  mask-size: 20px 20px;
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  transition:
    transform 280ms cubic-bezier(0.2, 0, 0, 1),
    background-color 150ms cubic-bezier(0.2, 0, 0, 1);
}
.btn-collapse__icon--flipped {
  transform: rotate(180deg);
}

.sidebar:not(.expanded) .btn-collapse {
  width: calc(var(--layout-sidebar-sm-w) - 1px);
  border-left-color: transparent;
  border-radius: 0;
}

.sidebar--dark .btn-collapse {
  background: rgba(255, 255, 255, 0.06);
  border-top-color: rgba(255, 255, 255, 0.12);
  border-left-color: rgba(255, 255, 255, 0.12);
}
.sidebar--dark:not(.expanded) .btn-collapse {
  border-left-color: transparent;
}
.sidebar--dark .btn-collapse__icon {
  background-color: rgba(255, 255, 255, 0.8);
}
.sidebar--dark .btn-collapse:hover {
  background: rgba(255, 255, 255, 0.14);
}

@media (max-width: 768px) {
  .sidebar-host {
    display: none;
  }
}
</style>

<style>
/* Teleported Tooltip (Collapsed UX) */
.sidebar-tooltip {
  position: fixed;
  z-index: var(--z-header-pop);
  transform: translateY(-50%);
  padding: 6px 10px;
  border-radius: var(--radius-inner);
  background: var(--neutral-950);
  color: var(--text-white);
  font-size: var(--text-sm);
  font-weight: var(--fw-medium);
  line-height: var(--text-sm-lh);
  white-space: nowrap;
  pointer-events: none;
  box-shadow: var(--shadow-popover);
}

.sidebar-tooltip--dark {
  background: #2b2f3c;
  border: 1px solid rgba(255, 255, 255, 0.12);
}

.sidebar-tooltip-enter-active,
.sidebar-tooltip-leave-active {
  transition:
    opacity 150ms cubic-bezier(0.2, 0, 0, 1),
    transform 150ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-tooltip-enter-from,
.sidebar-tooltip-leave-to {
  opacity: 0;
  transform: translate(-4px, -50%);
}

/* Teleported Flyout & 3-Column Mega-Flyout */
.sidebar-flyout {
  position: fixed;
  z-index: var(--z-header-pop);
  min-width: 224px;
  max-width: calc(100vw - 88px);
  padding: 8px;
  background: var(--bg-white);
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default);
  box-shadow: var(--shadow-popover);
}

.sidebar-flyout--mega {
  padding: 16px;
  min-width: 580px;
}

.sidebar-flyout--dark {
  background: #232631;
  border-color: rgba(255, 255, 255, 0.12);
}

.sidebar-flyout-list,
.sidebar-mega-col__list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.sidebar-mega-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(160px, 1fr));
  gap: 20px;
}

.sidebar-mega-col {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.sidebar-mega-col__title {
  padding: 2px 10px 4px;
  font-size: var(--text-sm);
  font-weight: var(--fw-semibold);
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.02em;
}

.sidebar-flyout--dark .sidebar-mega-col__title {
  color: rgba(255, 255, 255, 0.55);
}

.sidebar-flyout-item {
  display: flex;
  align-items: center;
  width: 100%;
  min-height: 34px;
  padding: 6px 10px;
  border: none;
  border-radius: var(--radius-inner);
  background: transparent;
  color: var(--text-primary);
  font-size: var(--text-body);
  font-weight: var(--fw-medium);
  line-height: var(--text-body-lh);
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
  transition: background 140ms cubic-bezier(0.2, 0, 0, 1), color 140ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-flyout-item:hover {
  background: var(--bg-brand-light);
}

.sidebar-flyout-item.active {
  background: var(--bg-brand-light);
  color: var(--text-brand);
  font-weight: var(--fw-semibold);
}

.sidebar-flyout--dark .sidebar-flyout-item {
  color: rgba(255, 255, 255, 0.85);
}

.sidebar-flyout--dark .sidebar-flyout-item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.sidebar-flyout--dark .sidebar-flyout-item.active {
  background: rgba(255, 255, 255, 0.16);
  color: var(--text-white);
}

.sidebar-flyout-enter-active,
.sidebar-flyout-leave-active {
  transition:
    opacity 150ms cubic-bezier(0.2, 0, 0, 1),
    transform 160ms cubic-bezier(0.2, 0, 0, 1);
}

.sidebar-flyout-enter-from,
.sidebar-flyout-leave-to {
  opacity: 0;
  transform: translateX(-4px);
}
</style>

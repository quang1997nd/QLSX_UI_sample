<template>
  <section class="card table-card">
    <div class="table-card__head">
      <div class="table-card__title-block">
        <h3 class="h3">{{ title }}</h3>
        <div class="table-card__sub">{{ subtitle }}</div>
      </div>

      <div v-if="showTools" class="table-card__tools">
        <button
          type="button"
          class="btn-icon btn-icon--sm"
          title="Làm mới dữ liệu"
          aria-label="Làm mới dữ liệu"
          @click="emit('refresh')"
        >
          <TIcon name="refresh" :size="16" />
        </button>
        <button
          type="button"
          class="btn-icon btn-icon--sm"
          title="Lọc dữ liệu"
          aria-label="Lọc dữ liệu"
          @click="emit('filter')"
        >
          <TIcon name="filter" :size="16" />
        </button>
      </div>
    </div>

    <div class="table-scroll">
      <table class="mds-table">
        <thead>
          <tr>
            <th
              v-for="col in columns"
              :key="col.key"
              :class="{
                'col-right': col.align === 'right',
                'col-center': col.align === 'center',
              }"
              :style="col.width ? { width: col.width } : undefined"
            >
              {{ col.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(row, idx) in rows"
            :key="idx"
            class="mds-table__row"
            @click="emit('row-click', row)"
          >
            <td
              v-for="col in columns"
              :key="col.key"
              :class="{
                'col-right tnum': col.align === 'right',
                'col-center tnum': col.align === 'center',
              }"
            >
              <template v-if="col.type === 'product'">
                <div class="prod-cell">
                  <span class="prod-thumb" :class="`prod-thumb--${row.tone || 'neutral'}`">
                    <TIcon :name="row.icon || 'package'" :size="15" />
                  </span>
                  <span class="prod-name" :title="row[col.key]">{{ row[col.key] }}</span>
                </div>
              </template>
              <template v-else-if="col.type === 'number'">
                {{ fmtNum(row[col.key], { decimals: col.decimals ?? 0 }) }}
              </template>
              <template v-else>
                <span class="cell-text">{{ row[col.key] }}</span>
              </template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import TIcon from './TIcon.vue'
import { fmtNum } from '../utils/number'

defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  columns: { type: Array, required: true },
  rows: { type: Array, required: true },
  showTools: { type: Boolean, default: false },
})

const emit = defineEmits(['refresh', 'filter', 'row-click'])
</script>

<style scoped>
.table-card {
  display: flex;
  flex-direction: column;
  gap: var(--card-gap);
}

.table-card__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
}

.table-card__title-block {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.table-card__sub {
  font-size: var(--text-body);
  color: var(--text-secondary);
  line-height: var(--text-body-lh);
}

.table-card__tools {
  display: flex;
  align-items: center;
  gap: var(--gap-control);
  flex-shrink: 0;
}

/* Inner table on white card: border only, NO shadow */
.table-scroll {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--stroke-neutral-light);
  border-radius: var(--radius-default);
}

.mds-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.mds-table thead th {
  height: 36px;
  padding: 0 8px;
  background: var(--dt-header-bg);
  color: var(--text-primary);
  font-size: var(--text-body);
  font-weight: var(--fw-semibold);
  text-align: left;
  white-space: nowrap;
  border-bottom: 1px solid var(--stroke-neutral-light);
}

.mds-table tbody td {
  height: 44px;
  padding: 0 8px;
  font-size: var(--text-body);
  color: var(--text-primary);
  border-bottom: 1px solid var(--stroke-neutral-light);
  vertical-align: middle;
}

.mds-table thead th:first-child,
.mds-table tbody td:first-child {
  padding-left: 12px;
}

.mds-table thead th:last-child,
.mds-table tbody td:last-child {
  padding-right: 12px;
}

.mds-table tbody tr:last-child td {
  border-bottom: none;
}

.mds-table__row {
  cursor: pointer;
  transition: background 0.12s ease;
}

.mds-table__row:hover {
  background: var(--bg-brand-light);
}

.mds-table th.col-right,
.mds-table td.col-right {
  text-align: right;
}

.mds-table th.col-center,
.mds-table td.col-center {
  text-align: center;
}

.prod-cell {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.prod-thumb {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: var(--radius-inner);
  flex-shrink: 0;
}
.prod-thumb--neutral { background: var(--bg-neutral-light); color: var(--icon-neutral); }
.prod-thumb--warning { background: var(--bg-warning-light); color: var(--icon-warning); }
.prod-thumb--info    { background: var(--bg-info-light);    color: var(--icon-info); }
.prod-thumb--success { background: var(--bg-success-light); color: var(--icon-success); }

.prod-name {
  font-weight: var(--fw-medium);
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.cell-text {
  white-space: nowrap;
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowUp, ArrowDown } from 'lucide-vue-next'
import { useTable } from '../../../composables/useTable'
import Checkbox from '../../atoms/Checkbox/Checkbox.vue'
import EmptyState from '../../organisms/EmptyState/EmptyState.vue'
import SkeletonLoader from '../../molecules/SkeletonLoader/SkeletonLoader.vue'
import Pagination from '../../molecules/Pagination/Pagination.vue'

defineOptions({ name: 'DsDataTable' })

export interface DataTableColumn {
  key: string
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  width?: string
}

const props = withDefaults(defineProps<{
  columns: DataTableColumn[]
  data: any[]
  density?: 'compact' | 'normal' | 'spacious'
  selectable?: boolean
  stickyHeader?: boolean
  loading?: boolean
  emptyTitle?: string
  emptyDescription?: string
  pagination?: boolean
  rowsPerPage?: number
  rowKey?: string
}>(), {
  density: 'normal',
  selectable: false,
  stickyHeader: false,
  loading: false,
  emptyTitle: 'No data available',
  pagination: false,
  rowsPerPage: 10,
  rowKey: 'id'
})



const dataRef = computed(() => props.data)

const {
  sortState,
  handleSort,
  selectedRows,
  toggleSelection,
  toggleAll,
  isAllSelected,
  isIndeterminate,
  currentPage,
  totalPages,
  paginatedData,
  sortedData
} = useTable({
  data: dataRef,
  rowsPerPage: props.rowsPerPage
})

const displayData = computed(() => {
  return props.pagination ? paginatedData.value : sortedData.value
})

const densityClasses = computed(() => {
  const densities = {
    compact: 'px-4 py-2',
    normal: 'px-4 py-3',
    spacious: 'px-6 py-4'
  }
  return densities[props.density]
})

const handleSelectAll = () => {
  const allKeys = displayData.value.map(row => row[props.rowKey])
  toggleAll(allKeys)
}
</script>

<template>
  <div class="w-full flex flex-col bg-white border border-[var(--color-border)] rounded-md overflow-hidden relative">
    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse">
        <!-- Header -->
        <thead
          class="bg-[var(--color-gray-50)] text-[12px] font-medium text-[var(--color-text-tertiary)] uppercase tracking-wider"
          :class="stickyHeader ? 'sticky top-0 z-10 shadow-sm' : ''"
        >
          <tr>
            <!-- Select All Checkbox -->
            <th v-if="selectable" class="w-[48px] border-b border-[var(--color-border)]" :class="densityClasses">
              <Checkbox
                :model-value="isAllSelected"
                :indeterminate="isIndeterminate"
                @update:model-value="handleSelectAll"
              />
            </th>

            <!-- Columns -->
            <th
              v-for="col in columns"
              :key="col.key"
              class="border-b border-[var(--color-border)]"
              :class="[
                densityClasses,
                col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left',
                col.sortable ? 'cursor-pointer hover:bg-[var(--color-gray-100)] transition-colors select-none group' : ''
              ]"
              :style="{ width: col.width }"
              @click="col.sortable ? handleSort(col.key) : null"
            >
              <div class="flex items-center gap-1.5" :class="[
                col.align === 'center' ? 'justify-center' : col.align === 'right' ? 'justify-end' : 'justify-start'
              ]">
                <span>{{ col.label }}</span>
                <span v-if="col.sortable" class="inline-flex flex-col items-center">
                  <ArrowUp
                    v-if="sortState?.column === col.key && sortState.direction === 'asc'"
                    class="w-3 h-3 text-[var(--color-text-primary)]"
                  />
                  <ArrowDown
                    v-else-if="sortState?.column === col.key && sortState.direction === 'desc'"
                    class="w-3 h-3 text-[var(--color-text-primary)]"
                  />
                  <ArrowUp
                    v-else
                    class="w-3 h-3 text-transparent group-hover:text-[var(--color-gray-300)]"
                  />
                </span>
              </div>
            </th>
          </tr>
        </thead>

        <!-- Body -->
        <tbody class="text-[14px] text-[var(--color-text-primary)]">
          <!-- Loading State -->
          <template v-if="loading">
            <tr v-for="i in rowsPerPage" :key="`skeleton-${i}`" class="border-b border-[var(--color-border)] last:border-0">
              <td v-if="selectable" class="w-[48px]" :class="densityClasses">
                <SkeletonLoader variant="avatar" width="w-4" height="h-4" class="rounded" />
              </td>
              <td v-for="col in columns" :key="col.key" :class="densityClasses">
                <SkeletonLoader variant="text" :lines="1" :height="'h-4'" :width="Math.random() > 0.5 ? 'w-full' : 'w-2/3'" />
              </td>
            </tr>
          </template>

          <!-- Empty State -->
          <tr v-else-if="displayData.length === 0">
            <td :colspan="selectable ? columns.length + 1 : columns.length" class="p-0 border-b border-[var(--color-border)] last:border-0">
              <EmptyState
                size="sm"
                :title="emptyTitle"
                :description="emptyDescription"
              />
            </td>
          </tr>

          <!-- Data Rows -->
          <template v-else>
            <tr
              v-for="(row, idx) in displayData"
              :key="row[rowKey] || idx"
              class="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-gray-50)] transition-colors"
              :class="selectedRows.has(row[rowKey]) ? 'bg-[var(--color-surface-nav-active)]' : ''"
            >
              <td v-if="selectable" class="w-[48px]" :class="densityClasses">
                <Checkbox
                  :model-value="selectedRows.has(row[rowKey])"
                  @update:model-value="toggleSelection(row[rowKey])"
                />
              </td>
              <td
                v-for="col in columns"
                :key="col.key"
                :class="[
                  densityClasses,
                  col.align === 'center' ? 'text-center' : col.align === 'right' ? 'text-right' : 'text-left'
                ]"
              >
                <!-- Slot for custom cell rendering -->
                <slot :name="`cell-${col.key}`" :row="row" :value="row[col.key]">
                  {{ row[col.key] }}
                </slot>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <!-- Footer / Pagination -->
    <div
      v-if="pagination && !loading && displayData.length > 0"
      class="flex items-center justify-between px-4 py-3 border-t border-[var(--color-border)] bg-white"
    >
      <div class="text-[13px] text-[var(--color-text-secondary)]">
        <template v-if="selectable && selectedRows.size > 0">
          {{ selectedRows.size }} row(s) selected.
        </template>
        <template v-else>
          Showing {{ (currentPage - 1) * rowsPerPage + 1 }} to {{ Math.min(currentPage * rowsPerPage, data.length) }} of {{ data.length }} results.
        </template>
      </div>
      <Pagination
        v-model="currentPage"
        :total-pages="totalPages"
      />
    </div>
  </div>
</template>

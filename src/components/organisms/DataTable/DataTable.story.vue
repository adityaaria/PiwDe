<script setup lang="ts">
import { ref, reactive } from 'vue'
import DataTable, { type DataTableColumn } from './DataTable.vue'
import Badge from '../../atoms/Badge/Badge.vue'
import { logEvent } from 'histoire/client'

const columns: DataTableColumn[] = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', align: 'center' },
  { key: 'actions', label: '', align: 'right', width: '80px' }
]

const data = ref(Array.from({ length: 45 }).map((_, i) => ({
  id: `user-${i + 1}`,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  role: i % 3 === 0 ? 'Admin' : 'Member',
  status: i % 4 === 0 ? 'Inactive' : 'Active'
})))

const state = reactive({
  density: 'normal' as 'compact' | 'normal' | 'spacious',
  selectable: true,
  stickyHeader: false,
  loading: false,
  pagination: true,
  rowsPerPage: 5,
  emptyTitle: 'No users found',
  emptyDescription: 'Try adjusting your search or filters.'
})
</script>

<template>
  <Story title="Organisms/DataTable" :layout="{ type: 'grid', width: '100%' }">
    <Variant title="Playground">
      <div class="p-6 h-[400px] overflow-auto bg-[var(--color-surface-page)]">
        <DataTable
          :columns="columns"
          :data="state.loading ? [] : data"
          :density="state.density"
          :selectable="state.selectable"
          :sticky-header="state.stickyHeader"
          :loading="state.loading"
          :pagination="state.pagination"
          :rows-per-page="state.rowsPerPage"
          :empty-title="state.emptyTitle"
          :empty-description="state.emptyDescription"
          row-key="id"
        >
          <!-- Custom Status Cell -->
          <template #cell-status="{ value }">
            <Badge :variant="value === 'Active' ? 'done' : 'blocked'">
              {{ value }}
            </Badge>
          </template>
          <!-- Custom Actions Cell -->
          <template #cell-actions="{ row }">
            <button class="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]" @click="logEvent('edit', row)">
              Edit
            </button>
          </template>
        </DataTable>
      </div>
      
      <template #controls>
        <HstSelect v-model="state.density" title="Density" :options="['compact', 'normal', 'spacious']" />
        <HstCheckbox v-model="state.selectable" title="Selectable" />
        <HstCheckbox v-model="state.stickyHeader" title="Sticky Header" />
        <HstCheckbox v-model="state.loading" title="Loading State" />
        <HstCheckbox v-model="state.pagination" title="Pagination" />
        <HstNumber v-model="state.rowsPerPage" title="Rows Per Page" :min="1" :max="20" />
        <HstText v-model="state.emptyTitle" title="Empty Title" />
        <HstText v-model="state.emptyDescription" title="Empty Description" />
      </template>
    </Variant>

    <Variant title="Loading State">
      <div class="p-6">
        <DataTable
          :columns="columns"
          :data="[]"
          loading
          :rows-per-page="4"
        />
      </div>
    </Variant>

    <Variant title="Empty State">
      <div class="p-6">
        <DataTable
          :columns="columns"
          :data="[]"
          empty-title="No users found"
          empty-description="Try adjusting your search or filters."
        />
      </div>
    </Variant>

    <Variant title="Density: Compact">
      <div class="p-6">
        <DataTable
          :columns="columns.slice(0, 3)"
          :data="data.slice(0, 3)"
          density="compact"
        />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# DataTable

A robust data table component for displaying structured tabular data.

## Features
- Sorting by column
- Pagination
- Row selection (checkboxes)
- Density variations (compact, normal, spacious)
- Sticky header
- Loading and Empty states
- Custom cell rendering via slots

## Key Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `DataTableColumn[]` | Required | Array defining table columns. |
| `data` | `any[]` | Required | Array of data objects. |
| `density` | `'compact' \| 'normal' \| 'spacious'` | `'normal'` | Padding size for cells. |
| `selectable` | `boolean` | `false` | Enables row selection checkboxes. |
| `stickyHeader` | `boolean` | `false` | Makes the table header sticky. |
| `loading` | `boolean` | `false` | Shows a skeleton loader when true. |
| `pagination` | `boolean` | `false` | Enables pagination controls. |
| `rowsPerPage` | `number` | `10` | Number of rows displayed per page. |
| `rowKey` | `string` | `'id'` | Unique key in the data object for row selection. |
</docs>

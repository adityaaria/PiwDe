<script setup lang="ts">
// Trigger typecheck
import { ref } from 'vue'
import DataTable from '../../organisms/DataTable/DataTable.vue'
import PageHeader from '../../organisms/PageHeader/PageHeader.vue'
import Button from '../../atoms/Button/Button.vue'
import Input from '../../atoms/Input/Input.vue'
import Select from '../../molecules/Select/Select.vue'
import Badge from '../../atoms/Badge/Badge.vue'
import { Plus, Search, Filter } from 'lucide-vue-next'

const columns = [
  { key: 'invoice', label: 'Invoice' },
  { key: 'client', label: 'Client', sortable: true },
  { key: 'amount', label: 'Amount', align: 'right' as const, sortable: true },
  { key: 'status', label: 'Status', align: 'center' as const },
  { key: 'date', label: 'Date', sortable: true }
]

const data = ref(Array.from({ length: 15 }).map((_, i) => ({
  id: i + 1,
  invoice: `INV-${1000 + i}`,
  client: `Client ${i + 1}`,
  amount: `$${(Math.random() * 1000).toFixed(2)}`,
  status: ['Paid', 'Pending', 'Overdue'][i % 3],
  date: new Date(Date.now() - Math.random() * 10000000000).toLocaleDateString()
})))

const statusFilter = ref('')
const statusOptions = [
  { label: 'All Status', value: '' },
  { label: 'Paid', value: 'Paid' },
  { label: 'Pending', value: 'Pending' },
  { label: 'Overdue', value: 'Overdue' }
]
</script>

<template>
  <Story title="Playbook/Patterns/DataTable Page" :layout="{ type: 'single', iframe: true }">
    <Variant title="Full Page Structure">
      <div class="bg-[var(--color-surface-page)] min-h-screen flex flex-col">
        <!-- Header -->
        <PageHeader title="Invoices" description="Manage and track your billing.">
          <template #actions>
            <Button variant="secondary" icon-position="left">
              <template #icon><Filter class="w-4 h-4" /></template>
              Export
            </Button>
            <Button variant="primary" icon-position="left">
              <template #icon><Plus class="w-4 h-4" /></template>
              Create Invoice
            </Button>
          </template>
        </PageHeader>

        <!-- Main Content -->
        <main class="flex-1 p-8">
          <div class="max-w-[1200px] mx-auto space-y-6">
            
            <!-- Filters Toolbar -->
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3 w-full max-w-md">
                <div class="relative w-64">
                  <Search class="absolute left-3 top-2.5 w-4 h-4 text-[var(--color-text-tertiary)]" />
                  <Input placeholder="Search invoices..." class="pl-9" />
                </div>
                <div class="w-40">
                  <Select v-model="statusFilter" :options="statusOptions" />
                </div>
              </div>
            </div>

            <!-- Table -->
            <DataTable
              :columns="columns"
              :data="data"
              selectable
              pagination
              :rows-per-page="10"
              sticky-header
            >
              <template #cell-status="{ value }">
                <Badge
                  :variant="value === 'Paid' ? 'done' : value === 'Pending' ? 'progress' : 'blocked'"
                >
                  {{ value }}
                </Badge>
              </template>
              <template #cell-invoice="{ value }">
                <span class="font-medium text-[var(--color-text-primary)]">{{ value }}</span>
              </template>
            </DataTable>

          </div>
        </main>
      </div>
    </Variant>
  </Story>
</template>

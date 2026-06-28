<script setup lang="ts">
import { ref } from 'vue'
import { Home, Activity, Users, Settings, FileText, Download, Calendar as CalendarIcon, TrendingUp, Search } from 'lucide-vue-next'
import DashboardTemplate from '../../templates/DashboardTemplate/DashboardTemplate.vue'
import PageHeader from '../../organisms/PageHeader/PageHeader.vue'
import StatCard from '../../organisms/StatCard/StatCard.vue'
import Card from '../../organisms/Card/Card.vue'
import DataTable from '../../organisms/DataTable/DataTable.vue'
import Button from '../../atoms/Button/Button.vue'
import Input from '../../atoms/Input/Input.vue'
import DatePicker from '../../molecules/DatePicker/DatePicker.vue'
import Badge from '../../atoms/Badge/Badge.vue'
import DropdownMenu from '../../organisms/DropdownMenu/DropdownMenu.vue'

defineOptions({ name: 'DsDashboardPage' })

const activeRailId = ref('home')
const activePanelId = ref('overview')
const dateRange = ref<Date[]>([])
const searchQuery = ref('')

const railItems = [
  { id: 'home', icon: Home, label: 'Home' },
  { id: 'activity', icon: Activity, label: 'Activity' },
  { id: 'users', icon: Users, label: 'Customers' }
]

const panelSections = [
  {
    title: 'Workspace',
    items: [
      { id: 'overview', icon: Home, label: 'Overview' },
      { id: 'reports', icon: FileText, label: 'Reports' }
    ]
  },
  {
    title: 'Settings',
    items: [
      { id: 'general', icon: Settings, label: 'General Settings' }
    ]
  }
]

const recentTransactions = [
  { id: 'TRX-1092', customer: 'Acme Corp', amount: '$4,200.00', status: 'Completed', date: 'Oct 24, 2026' },
  { id: 'TRX-1093', customer: 'Stark Industries', amount: '$12,500.00', status: 'Processing', date: 'Oct 24, 2026' },
  { id: 'TRX-1094', customer: 'Wayne Enterprises', amount: '$8,950.00', status: 'Completed', date: 'Oct 23, 2026' },
  { id: 'TRX-1095', customer: 'Oscorp', amount: '$1,200.00', status: 'Failed', date: 'Oct 22, 2026' },
]

const exportOptions = [
  { key: 'csv', label: 'Export as CSV' },
  { key: 'pdf', label: 'Export as PDF' },
  { divider: true, key: 'div1' },
  { key: 'print', label: 'Print Report' }
]

const handleExport = (key: string) => {
  console.log('Exporting as', key)
}
</script>

<template>
  <DashboardTemplate
    :rail-items="railItems"
    :active-rail-id="activeRailId"
    @update:active-rail-id="activeRailId = $event"
    :user="{ name: 'Syilla E.', src: 'https://i.pravatar.cc/150?u=syilla' }"
    workspace-name="Design System"
    plan-name="Enterprise"
    :panel-sections="panelSections"
    :active-panel-item-id="activePanelId"
    @update:active-panel-item-id="activePanelId = $event"
  >
      
    <!-- Top Header -->
    <template #header>
      <PageHeader
        title="Dashboard Overview"
        description="Monitor your business metrics and recent transactions."
        :breadcrumbs="[
          { label: 'Workspace', href: '#' },
          { label: 'Overview', href: '#' }
        ]"
      >
        <template #actions>
          <div class="flex items-center gap-3">
            <div class="w-64">
              <DatePicker v-model="dateRange" range placeholder="Filter by date range" />
            </div>
            <DropdownMenu :items="exportOptions" @select="handleExport">
              <template #trigger>
                <Button variant="secondary" :icon-left="Download">Export</Button>
              </template>
            </DropdownMenu>
            <Button variant="primary">Create Report</Button>
          </div>
        </template>
      </PageHeader>
    </template>
      
    <!-- Metrics -->
    <template #metrics>
      <StatCard title="Total Revenue" value="$128,430" trend-value="+14.5%" trend="up" />
      <StatCard title="Active Customers" value="1,432" trend-value="+5.2%" trend="up" />
      <StatCard title="New Orders" value="384" trend-value="-2.1%" trend="down" />
      <StatCard title="Conversion Rate" value="3.8%" trend-value="+1.2%" trend="up" />
    </template>

    <!-- Charts -->
    <template #charts>
      <!-- Chart Placeholder -->
      <Card title="Revenue Overview" :icon="TrendingUp" class="min-h-[400px] flex flex-col">
        <div class="flex-1 flex items-center justify-center border-2 border-dashed border-[var(--color-border)] rounded-md m-4 bg-[var(--color-surface-raised)] text-[var(--color-text-tertiary)]">
          [ Chart Component Placeholder ]
        </div>
      </Card>
    </template>

    <!-- Activity -->
    <template #activity>
      <Card title="Recent Activity" :icon="Activity">
        <div class="space-y-4 pt-2">
          <div v-for="i in 5" :key="i" class="flex gap-4">
            <div class="w-2 h-2 mt-2 rounded-full bg-[var(--color-primary)] shrink-0"></div>
            <div>
              <p class="text-sm font-medium">User uploaded new document</p>
              <p class="text-xs text-[var(--color-text-tertiary)]">2 hours ago</p>
            </div>
          </div>
        </div>
      </Card>
    </template>

    <!-- Tables -->
    <template #tables>
      <!-- Full Width Table -->
      <Card title="Recent Transactions" :icon="FileText" padding="p-0">
        <template #header>
          <div class="flex items-center justify-between w-full">
            <div class="flex items-center gap-3">
              <FileText class="w-5 h-5 text-[var(--color-text-secondary)]" />
              <h3 class="font-semibold text-[15px] leading-none">Recent Transactions</h3>
            </div>
            <div class="w-64">
              <Input v-model="searchQuery" placeholder="Search transactions..." :icon-left="Search" />
            </div>
          </div>
        </template>
        
        <table class="w-full text-sm text-left border-collapse">
          <thead class="text-xs text-[var(--color-text-secondary)] uppercase bg-[var(--color-surface-raised)] border-y border-[var(--color-border)]">
            <tr>
              <th class="px-6 py-3 font-medium">Transaction ID</th>
              <th class="px-6 py-3 font-medium">Customer</th>
              <th class="px-6 py-3 font-medium">Date</th>
              <th class="px-6 py-3 font-medium">Amount</th>
              <th class="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="trx in recentTransactions" :key="trx.id" class="border-b border-[var(--color-border)] hover:bg-[var(--color-surface-nav-hover)] transition-colors">
              <td class="px-6 py-4 font-medium">{{ trx.id }}</td>
              <td class="px-6 py-4">{{ trx.customer }}</td>
              <td class="px-6 py-4 text-[var(--color-text-secondary)]">{{ trx.date }}</td>
              <td class="px-6 py-4">{{ trx.amount }}</td>
              <td class="px-6 py-4">
                <Badge v-if="trx.status === 'Completed'" variant="done">{{ trx.status }}</Badge>
                <Badge v-else-if="trx.status === 'Processing'" variant="progress">{{ trx.status }}</Badge>
                <Badge v-else variant="blocked">{{ trx.status }}</Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </Card>
    </template>
  </DashboardTemplate>
</template>

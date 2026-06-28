<script setup lang="ts">
import { type Component } from 'vue'
import Sidebar from '../../organisms/Sidebar/Sidebar.vue'

defineOptions({ name: 'DsDashboardTemplate' })

// This template defines the structural layout of a Dashboard page, agnostic of real data.
// It uses slots to allow the Page component to inject data-connected Organisms.

defineProps<{
  // Passthrough props for the Sidebar Shell
  railItems: any[]
  activeRailId?: string
  user?: { name: string; src?: string }
  workspaceName: string
  planName: string
  searchQuery?: string
  panelSections: any[]
  workspaces?: any[]
  activePanelItemId?: string
}>()

const emit = defineEmits<{
  'update:activeRailId': [id: string]
  'update:activePanelItemId': [id: string]
  'update:searchQuery': [query: string]
}>()
</script>

<template>
  <Sidebar
    :rail-items="railItems"
    :active-rail-id="activeRailId"
    @update:active-rail-id="emit('update:activeRailId', $event)"
    :user="user"
    :workspace-name="workspaceName"
    :plan-name="planName"
    :search-query="searchQuery"
    @update:search-query="emit('update:searchQuery', $event)"
    :panel-sections="panelSections"
    :workspaces="workspaces"
    :active-panel-item-id="activePanelItemId"
    @update:active-panel-item-id="emit('update:activePanelItemId', $event)"
  >
    <!-- Header Area -->
    <slot name="header"></slot>

    <!-- Main Content Layout -->
    <div class="p-5 md:p-6 w-full space-y-4">
      
      <!-- Top Row: KPI Metrics (usually 4 columns) -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <slot name="metrics"></slot>
      </div>

      <!-- Middle Row: Charts & Activity (2/3 and 1/3 split) -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="lg:col-span-2 space-y-4">
          <slot name="charts"></slot>
        </div>
        <div class="space-y-4">
          <slot name="activity"></slot>
        </div>
      </div>

      <!-- Bottom Row: Full width tables or lists -->
      <slot name="tables"></slot>

    </div>
  </Sidebar>
</template>

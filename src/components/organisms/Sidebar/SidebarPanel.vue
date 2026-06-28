<script setup lang="ts">
import { type Component } from 'vue'
import { ChevronDown, Search, Plus, Hash } from 'lucide-vue-next'
import SidebarNavItem from './SidebarNavItem.vue'

defineOptions({ name: 'DsSidebarPanel' })

export interface PanelSection {
  title?: string
  items: {
    id: string
    label: string
    icon?: Component
    badge?: number | string
  }[]
}

export interface Workspace {
  id: string
  name: string
}

defineProps<{
  workspaceName: string
  planName: string
  searchQuery?: string
  sections: PanelSection[]
  workspaces?: Workspace[]
  activeItemId?: string
}>()

const emit = defineEmits<{
  'update:searchQuery': [query: string]
  'update:activeItemId': [id: string]
  'click:addWorkspace': []
}>()

const onSearchInput = (e: Event) => {
  emit('update:searchQuery', (e.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="flex flex-col w-[--sidebar-panel-width] h-full bg-[var(--color-surface-base)] border-r border-[var(--color-border)] overflow-y-auto overflow-x-hidden">
    <!-- Header -->
    <div class="p-4">
      <button
        type="button"
        class="w-full flex items-center justify-between p-2 -mx-2 rounded-md hover:bg-[var(--color-surface-nav-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
      >
        <div class="flex flex-col items-start truncate">
          <span class="text-[14px] font-semibold text-[var(--color-text-primary)] truncate">{{ workspaceName }}</span>
          <span class="text-[12px] text-[var(--color-text-tertiary)] truncate">{{ planName }}</span>
        </div>
        <ChevronDown class="w-4 h-4 text-[var(--color-text-tertiary)] shrink-0 ml-2" aria-hidden="true" />
      </button>
      
      <!-- Search -->
      <div class="mt-4 relative">
        <div class="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
          <Search class="h-4 w-4 text-[var(--color-text-tertiary)]" aria-hidden="true" />
        </div>
        <input
          type="text"
          :value="searchQuery"
          @input="onSearchInput"
          placeholder="Search"
          class="block w-full pl-9 pr-3 py-1.5 bg-[var(--color-gray-100)] border-none rounded-md text-[13px] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:ring-2 focus:ring-[var(--color-border-focus)] focus:bg-white transition-colors"
        />
      </div>
    </div>

    <div class="flex-1 px-3 pb-4">
      <!-- Sections -->
      <div v-for="(section, idx) in sections" :key="idx" class="mt-4 first:mt-2">
        <h3 v-if="section.title" class="px-2 mb-1 text-[11px] font-semibold tracking-wider text-[var(--color-text-section)] uppercase">
          {{ section.title }}
        </h3>
        <div class="space-y-[2px]">
          <SidebarNavItem
            v-for="item in section.items"
            :key="item.id"
            :label="item.label"
            :icon="item.icon"
            :badge="item.badge"
            :active="activeItemId === item.id"
            @click="emit('update:activeItemId', item.id)"
          />
        </div>
      </div>

      <!-- Workspaces List -->
      <div v-if="workspaces && workspaces.length > 0" class="mt-6">
        <div class="flex items-center justify-between px-2 mb-1">
          <h3 class="text-[11px] font-semibold tracking-wider text-[var(--color-text-section)] uppercase">
            Projects
          </h3>
          <button
            type="button"
            class="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] rounded"
            aria-label="Add project"
            @click="emit('click:addWorkspace')"
          >
            <Plus class="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
        <div class="space-y-[2px]">
          <SidebarNavItem
            v-for="ws in workspaces"
            :key="ws.id"
            :label="ws.name"
            :icon="Hash"
            :active="activeItemId === ws.id"
            @click="emit('update:activeItemId', ws.id)"
          />
          <button
            type="button"
            class="w-full flex items-center gap-2 px-3 py-2 rounded-md text-[13px] text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-nav-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            @click="emit('click:addWorkspace')"
          >
            <Plus class="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Add new project</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

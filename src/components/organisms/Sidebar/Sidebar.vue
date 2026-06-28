<script setup lang="ts">
import { ref } from 'vue'
import { Menu } from 'lucide-vue-next'
import SidebarRail, { type RailItem } from './SidebarRail.vue'
import SidebarPanel, { type PanelSection, type Workspace } from './SidebarPanel.vue'
import Drawer from '../Drawer/Drawer.vue'
import Button from '../../atoms/Button/Button.vue'

defineOptions({ name: 'DsSidebar' })

defineProps<{
  railItems: RailItem[]
  activeRailId?: string
  user?: { name: string; src?: string }
  workspaceName: string
  planName: string
  searchQuery?: string
  panelSections: PanelSection[]
  workspaces?: Workspace[]
  activePanelItemId?: string
}>()

const emit = defineEmits<{
  'update:activeRailId': [id: string]
  'update:activePanelItemId': [id: string]
  'update:searchQuery': [query: string]
  'click:user': []
  'click:addWorkspace': []
}>()

const isMobileDrawerOpen = ref(false)
</script>

<template>
  <div class="flex h-screen w-full overflow-hidden bg-[var(--color-surface-page)] p-2 gap-2 text-[var(--color-text-primary)] relative z-10">
    
    <!-- Mobile Hamburger Button -->
    <div class="md:hidden absolute bottom-6 right-6 z-40">
      <Button 
        variant="primary" 
        :icon-left="Menu" 
        @click="isMobileDrawerOpen = true" 
        class="shadow-lg rounded-full w-12 h-12 flex items-center justify-center p-0" 
      />
    </div>

    <!-- Desktop Rail -->
    <div class="hidden md:block">
      <SidebarRail
        :items="railItems"
        :active-id="activeRailId"
        :user="user"
        @update:active-id="emit('update:activeRailId', $event)"
        @click:user="emit('click:user')"
      />
    </div>

    <div class="flex-1 flex min-w-0 bg-[var(--color-surface-base)] rounded-lg overflow-hidden shadow-sm">
      
      <!-- Desktop Panel -->
      <div class="hidden lg:block">
      <SidebarPanel
        :workspace-name="workspaceName"
        :plan-name="planName"
        :search-query="searchQuery"
        :sections="panelSections"
        :workspaces="workspaces"
        :active-item-id="activePanelItemId"
        @update:search-query="emit('update:searchQuery', $event)"
        @update:active-item-id="emit('update:activePanelItemId', $event)"
        @click:add-workspace="emit('click:addWorkspace')"
      />
      </div>

      <main class="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <slot></slot>
      </main>
    </div>

    <!-- Mobile Drawer -->
    <Drawer 
      v-model="isMobileDrawerOpen" 
      position="left" 
      size="md" 
      title="Navigation"
    >
      <div class="flex h-[calc(100vh-100px)] -mx-6 -my-5">
        <SidebarRail
          :items="railItems"
          :active-id="activeRailId"
          :user="user"
          @update:active-id="emit('update:activeRailId', $event); isMobileDrawerOpen = false"
          @click:user="emit('click:user'); isMobileDrawerOpen = false"
        />
        <SidebarPanel
          :workspace-name="workspaceName"
          :plan-name="planName"
          :search-query="searchQuery"
          :sections="panelSections"
          :workspaces="workspaces"
          :active-item-id="activePanelItemId"
          @update:search-query="emit('update:searchQuery', $event)"
          @update:active-item-id="emit('update:activePanelItemId', $event); isMobileDrawerOpen = false"
          @click:add-workspace="emit('click:addWorkspace')"
        />
      </div>
    </Drawer>
  </div>
</template>

<script setup lang="ts">
import { type Component } from 'vue'
import Avatar from '../../atoms/Avatar/Avatar.vue'

defineOptions({ name: 'DsSidebarRail' })

export interface RailItem {
  id: string
  icon: Component
  label: string
}

defineProps<{
  items: RailItem[]
  activeId?: string
  user?: { name: string; src?: string }
}>()

const emit = defineEmits<{
  'update:activeId': [id: string]
  'click:user': []
}>()
</script>

<template>
  <div class="flex flex-col items-center w-[56px] h-full bg-[#18181b] py-4 rounded-lg shrink-0">
    <!-- Rail Navigation -->
    <nav class="flex-1 w-full flex flex-col items-center gap-2 px-2">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        class="w-9 h-9 flex items-center justify-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181b]"
        :class="activeId === item.id ? 'bg-[var(--color-rail-active)] text-[var(--color-rail-icon-active)]' : 'text-[var(--color-rail-icon)] hover:bg-[var(--color-rail-hover)] hover:text-white'"
        :aria-label="item.label"
        :aria-current="activeId === item.id ? 'page' : undefined"
        @click="emit('update:activeId', item.id)"
      >
        <component :is="item.icon" class="w-5 h-5" aria-hidden="true" />
      </button>
    </nav>
    
    <!-- User Avatar -->
    <div v-if="user" class="px-2 mt-auto">
      <button
        type="button"
        class="w-9 h-9 flex items-center justify-center rounded-full transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#18181b]"
        aria-label="User Profile"
        @click="emit('click:user')"
      >
        <Avatar :name="user.name" :src="user.src" size="28" class="border-transparent" />
      </button>
    </div>
  </div>
</template>

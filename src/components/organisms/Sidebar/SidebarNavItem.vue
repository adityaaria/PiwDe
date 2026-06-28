<script setup lang="ts">
import type { Component } from 'vue'

defineOptions({ name: 'DsSidebarNavItem' })

defineProps<{
  label: string
  icon?: Component
  active?: boolean
  badge?: number | string
}>()

const emit = defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    type="button"
    class="w-full flex items-center justify-between px-3 py-2 rounded-md transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-1"
    :class="[
      active 
        ? 'bg-[var(--color-surface-nav-active)] font-medium text-[var(--color-text-primary)]' 
        : 'text-[var(--color-text-secondary)] font-normal hover:bg-[var(--color-surface-nav-hover)]'
    ]"
    @click="emit('click')"
  >
    <div class="flex items-center gap-2 overflow-hidden">
      <component
        v-if="icon"
        :is="icon"
        class="w-4 h-4 shrink-0"
        :class="active ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]'"
        aria-hidden="true"
      />
      <span class="text-[14px] truncate">{{ label }}</span>
    </div>
    
    <span
      v-if="badge !== undefined"
      class="flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[11px] font-medium rounded-full shrink-0"
      :class="active ? 'bg-white text-[var(--color-text-primary)] shadow-sm' : 'bg-[var(--color-gray-100)] text-[var(--color-gray-500)]'"
    >
      {{ badge }}
    </span>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsBadge' })

const props = withDefaults(defineProps<{
  variant?: 'progress' | 'done' | 'blocked' | 'todo'
}>(), {
  variant: 'todo'
})

const variantClasses = computed(() => {
  switch (props.variant) {
    case 'progress':
      return 'bg-[var(--color-status-progress-bg)] text-[var(--color-status-progress-text)]'
    case 'done':
      return 'bg-[var(--color-status-done-bg)] text-[var(--color-status-done-text)]'
    case 'blocked':
      return 'bg-[var(--color-status-blocked-bg)] text-[var(--color-status-blocked-text)]'
    case 'todo':
    default:
      return 'bg-[var(--color-status-todo-bg)] text-[var(--color-status-todo-text)]'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center justify-center px-[10px] py-[3px] rounded-full text-[12px] font-medium"
    :class="variantClasses"
  >
    <slot></slot>
  </span>
</template>

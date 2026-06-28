<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsAvatar' })

const props = withDefaults(defineProps<{
  src?: string
  name?: string
  size?: '24' | '28' | '32' | '40'
}>(), {
  size: '32',
  name: 'User'
})

const initials = computed(() => {
  if (!props.name) return 'U'
  const parts = props.name.split(' ')
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return props.name.substring(0, 2).toUpperCase()
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case '24': return 'w-6 h-6 text-[10px]'
    case '28': return 'w-7 h-7 text-[11px]'
    case '40': return 'w-10 h-10 text-[14px]'
    case '32':
    default: return 'w-8 h-8 text-[12px]'
  }
})

// Simple hash to pick a background color
const bgColor = computed(() => {
  const colors = [
    'bg-[var(--color-status-todo-bg)] text-[var(--color-status-todo-text)]',
    'bg-[var(--color-status-done-bg)] text-[var(--color-status-done-text)]',
    'bg-[var(--color-status-progress-bg)] text-[var(--color-status-progress-text)]',
    'bg-[var(--color-status-blocked-bg)] text-[var(--color-status-blocked-text)]'
  ]
  let hash = 0
  for (let i = 0; i < props.name.length; i++) {
    hash = props.name.charCodeAt(i) + ((hash << 5) - hash)
  }
  const index = Math.abs(hash) % colors.length
  return colors[index]
})
</script>

<template>
  <div
    class="relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 border border-[var(--color-border)]"
    :class="[sizeClasses, src ? 'bg-[var(--color-surface-base)]' : bgColor]"
    :aria-label="name"
  >
    <img
      v-if="src"
      :src="src"
      :alt="name"
      class="w-full h-full object-cover"
    />
    <span v-else class="font-medium tracking-wide">
      {{ initials }}
    </span>
  </div>
</template>

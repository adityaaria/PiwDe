<script setup lang="ts">
import { computed } from 'vue'
import { X } from 'lucide-vue-next'

defineOptions({ name: 'DsTag' })

const props = withDefaults(defineProps<{
  color?: 'todo' | 'blocked' | 'done' | 'progress'
  label?: string
  removable?: boolean
}>(), {
  color: 'todo',
  removable: false
})

const emit = defineEmits<{
  remove: []
}>()

const colorClasses = computed(() => {
  switch (props.color) {
    case 'blocked':
      return 'bg-[var(--color-status-blocked-bg)] text-[var(--color-status-blocked-text)]'
    case 'done':
      return 'bg-[var(--color-status-done-bg)] text-[var(--color-status-done-text)]'
    case 'progress':
      return 'bg-[var(--color-status-progress-bg)] text-[var(--color-status-progress-text)]'
    case 'todo':
    default:
      return 'bg-[var(--color-status-todo-bg)] text-[var(--color-status-todo-text)]'
  }
})
</script>

<template>
  <span
    class="inline-flex items-center px-[8px] py-[2px] rounded text-[12px] font-normal"
    :class="colorClasses"
  >
    <slot>{{ label }}</slot>
    
    <button
      v-if="removable"
      type="button"
      class="ml-1 inline-flex items-center justify-center hover:opacity-75 focus:outline-none rounded-sm focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-black"
      @click.stop="emit('remove')"
      aria-label="Remove tag"
    >
      <X class="w-3 h-3" aria-hidden="true" />
    </button>
  </span>
</template>

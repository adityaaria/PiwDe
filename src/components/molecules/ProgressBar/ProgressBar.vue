<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsProgressBar' })

const props = withDefaults(defineProps<{
  value?: number
  max?: number
  slim?: boolean
  color?: 'red' | 'done' | 'accent'
}>(), {
  value: 0,
  max: 100,
  slim: false,
  color: 'red'
})

const percentage = computed(() => {
  const percent = Math.round((props.value / props.max) * 100)
  return Math.max(0, Math.min(100, percent))
})

const colorClass = computed(() => {
  switch (props.color) {
    case 'done': return 'bg-[var(--color-status-done-text)]'
    case 'accent': return 'bg-[var(--color-accent)]'
    case 'red':
    default: return 'bg-[var(--color-progress-fill)]' // mapped to #ef4444 in tokens
  }
})

const heightClass = computed(() => {
  return props.slim ? 'h-[3px]' : 'h-[6px]'
})
</script>

<template>
  <div 
    class="w-full bg-[var(--color-progress-track)] rounded-full overflow-hidden"
    :class="heightClass"
    role="progressbar"
    :aria-valuenow="percentage"
    aria-valuemin="0"
    :aria-valuemax="100"
  >
    <div
      class="h-full rounded-full transition-all duration-300 ease-in-out"
      :class="colorClass"
      :style="{ width: `${percentage}%` }"
    ></div>
  </div>
</template>

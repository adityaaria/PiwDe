<script setup lang="ts">
import { useSlots } from 'vue'

defineOptions({ name: 'DsTimelineItem' })

withDefaults(defineProps<{
  title: string
  timestamp?: string
  icon?: any
  color?: 'primary' | 'success' | 'warning' | 'error' | 'neutral'
  isLast?: boolean
}>(), {
  color: 'neutral',
  isLast: false
})

const slots = useSlots()
</script>

<template>
  <div class="relative flex gap-4 w-full">
    <!-- Line & Dot Column -->
    <div class="flex flex-col items-center shrink-0 w-6">
      <!-- Icon or Dot -->
      <div 
        class="relative z-10 flex items-center justify-center w-6 h-6 rounded-full border-2 bg-white"
        :class="{
          'border-[var(--color-primary)] text-[var(--color-primary)]': color === 'primary',
          'border-green-500 text-green-500': color === 'success',
          'border-yellow-500 text-yellow-500': color === 'warning',
          'border-red-500 text-red-500': color === 'error',
          'border-[var(--color-gray-300)] text-[var(--color-gray-400)]': color === 'neutral',
        }"
      >
        <component v-if="icon" :is="icon" class="w-3 h-3" />
        <div v-else class="w-2 h-2 rounded-full bg-current" :class="color === 'neutral' ? 'bg-[var(--color-gray-300)]' : ''"></div>
      </div>
      
      <!-- Connecting Line -->
      <div 
        v-if="!isLast"
        class="flex-1 w-px bg-[var(--color-gray-200)] my-1"
        :class="$slots.default ? 'min-h-[2rem]' : 'min-h-[1rem]'"
      ></div>
    </div>

    <!-- Content Column -->
    <div class="flex-1 pb-6 pt-0.5">
      <div class="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 mb-1">
        <h4 class="text-[14px] font-medium text-[var(--color-text-primary)] leading-none">{{ title }}</h4>
        <span v-if="timestamp" class="text-[12px] text-[var(--color-text-tertiary)]">{{ timestamp }}</span>
      </div>
      
      <div v-if="$slots.default" class="mt-2 text-[13px] text-[var(--color-text-secondary)]">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

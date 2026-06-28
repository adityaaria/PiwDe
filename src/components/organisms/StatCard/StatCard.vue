<script setup lang="ts">
import { TrendingUp, TrendingDown } from 'lucide-vue-next'

defineOptions({ name: 'DsStatCard' })

defineProps<{
  title: string
  value: string | number
  trend?: 'up' | 'down'
  trendValue?: string
}>()
</script>

<template>
  <div class="flex flex-col bg-white border border-[var(--color-border)] rounded-lg p-4">
    <h3 class="text-[13px] text-[var(--color-text-secondary)] mb-2 font-medium">
      {{ title }}
    </h3>
    <div class="flex items-end justify-between mt-auto">
      <div class="text-[28px] font-semibold text-[var(--color-text-primary)] leading-none">
        {{ value }}
      </div>
      
      <div
        v-if="trend && trendValue"
        class="flex items-center gap-1 text-[13px] font-medium"
        :class="trend === 'up' ? 'text-[var(--color-status-done-text)]' : 'text-[var(--color-status-blocked-text)]'"
      >
        <TrendingUp v-if="trend === 'up'" class="w-4 h-4" aria-hidden="true" />
        <TrendingDown v-else class="w-4 h-4" aria-hidden="true" />
        <span>{{ trendValue }}</span>
      </div>
    </div>
  </div>
</template>

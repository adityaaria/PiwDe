<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsSkeletonLoader' })

const props = withDefaults(defineProps<{
  variant?: 'text' | 'avatar' | 'card'
  animation?: 'pulse' | 'shimmer'
  lines?: number // for text variant
  width?: string
  height?: string
}>(), {
  variant: 'text',
  animation: 'pulse',
  lines: 1,
})

const animationClass = computed(() => {
  return props.animation === 'pulse' ? 'animate-pulse' : 'relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_1.5s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/50 before:to-transparent'
})

const styleObj = computed(() => {
  const s: Record<string, string> = {}
  if (props.width) s.width = props.width
  if (props.height) s.height = props.height
  return s
})
</script>

<template>
  <div v-if="variant === 'text'" class="flex flex-col gap-2 w-full">
    <div
      v-for="i in lines"
      :key="i"
      class="bg-[var(--color-gray-200)] rounded"
      :class="[
        animationClass,
        i === lines && lines > 1 ? 'w-2/3' : 'w-full',
        height || 'h-4'
      ]"
      :style="styleObj"
    ></div>
  </div>

  <div
    v-else-if="variant === 'avatar'"
    class="bg-[var(--color-gray-200)] rounded-full shrink-0"
    :class="[animationClass, width || 'w-10', height || 'h-10']"
    :style="styleObj"
  ></div>

  <div
    v-else-if="variant === 'card'"
    class="bg-white border border-[var(--color-border)] rounded-lg p-5 w-full flex flex-col gap-4"
    :style="styleObj"
  >
    <!-- Header simulation -->
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-[var(--color-gray-200)] shrink-0" :class="animationClass"></div>
      <div class="flex flex-col gap-2 w-full">
        <div class="h-3 w-1/3 bg-[var(--color-gray-200)] rounded" :class="animationClass"></div>
        <div class="h-2 w-1/4 bg-[var(--color-gray-200)] rounded" :class="animationClass"></div>
      </div>
    </div>
    <!-- Body simulation -->
    <div class="flex flex-col gap-2 mt-2">
      <div class="h-3 w-full bg-[var(--color-gray-200)] rounded" :class="animationClass"></div>
      <div class="h-3 w-5/6 bg-[var(--color-gray-200)] rounded" :class="animationClass"></div>
      <div class="h-3 w-4/6 bg-[var(--color-gray-200)] rounded" :class="animationClass"></div>
    </div>
  </div>
</template>

<style scoped>
@keyframes shimmer {
  100% {
    transform: translateX(100%);
  }
}
</style>

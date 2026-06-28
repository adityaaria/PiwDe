<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsSpinner' })

const props = withDefaults(defineProps<{
  variant?: 'spinner' | 'dots' | 'bar'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  color?: string // text-class like 'text-blue-500' or hex, defaults to currentColor
}>(), {
  variant: 'spinner',
  size: 'md',
})

const sizeClasses = computed(() => {
  const sizes = {
    xs: { spinner: 'w-3 h-3 border-2', dots: 'w-1 h-1 gap-1', bar: 'h-1' },
    sm: { spinner: 'w-4 h-4 border-2', dots: 'w-1.5 h-1.5 gap-1', bar: 'h-1.5' },
    md: { spinner: 'w-6 h-6 border-[3px]', dots: 'w-2 h-2 gap-1.5', bar: 'h-2' },
    lg: { spinner: 'w-8 h-8 border-[3px]', dots: 'w-2.5 h-2.5 gap-1.5', bar: 'h-2.5' },
  }
  return sizes[props.size]
})
</script>

<template>
  <div class="inline-flex items-center justify-center" :class="color || 'text-current'" role="status" aria-label="Loading">
    <!-- Spinner Variant -->
    <div
      v-if="variant === 'spinner'"
      class="animate-spin rounded-full border-solid border-t-transparent border-current"
      :class="sizeClasses.spinner"
    ></div>

    <!-- Dots Variant -->
    <div
      v-else-if="variant === 'dots'"
      class="flex items-center justify-center"
      :class="sizeClasses.dots.split(' ').find(c => c.startsWith('gap-'))"
    >
      <div
        v-for="i in 3"
        :key="i"
        class="rounded-full bg-current animate-bounce"
        :class="sizeClasses.dots.replace(/gap-\S+/, '')"
        :style="{ animationDelay: `${(i - 1) * 0.15}s` }"
      ></div>
    </div>

    <!-- Bar Variant -->
    <div
      v-else-if="variant === 'bar'"
      class="w-full bg-[var(--color-gray-200)] overflow-hidden rounded-full"
      :class="sizeClasses.bar"
    >
      <div class="h-full bg-current rounded-full w-1/2 animate-[progress_1.5s_ease-in-out_infinite] origin-left"></div>
    </div>
  </div>
</template>

<style scoped>
@keyframes progress {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(200%); }
}
</style>

<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-vue-next'

defineOptions({ name: 'DsPagination' })

const props = withDefaults(defineProps<{
  modelValue: number
  totalPages: number
  siblingCount?: number
}>(), {
  siblingCount: 1
})

const emit = defineEmits<{
  'update:modelValue': [val: number]
}>()

const range = (start: number, end: number) => {
  const length = end - start + 1
  return Array.from({ length }, (_, idx) => idx + start)
}

const paginationRange = computed(() => {
  const totalPageNumbers = props.siblingCount + 5

  if (totalPageNumbers >= props.totalPages) {
    return range(1, props.totalPages)
  }

  const leftSiblingIndex = Math.max(props.modelValue - props.siblingCount, 1)
  const rightSiblingIndex = Math.min(props.modelValue + props.siblingCount, props.totalPages)

  const showLeftDots = leftSiblingIndex > 2
  const showRightDots = rightSiblingIndex < props.totalPages - 2

  const firstPageIndex = 1
  const lastPageIndex = props.totalPages

  if (!showLeftDots && showRightDots) {
    const leftItemCount = 3 + 2 * props.siblingCount
    const leftRange = range(1, leftItemCount)
    return [...leftRange, '...', props.totalPages]
  }

  if (showLeftDots && !showRightDots) {
    const rightItemCount = 3 + 2 * props.siblingCount
    const rightRange = range(props.totalPages - rightItemCount + 1, props.totalPages)
    return [firstPageIndex, '...', ...rightRange]
  }

  if (showLeftDots && showRightDots) {
    const middleRange = range(leftSiblingIndex, rightSiblingIndex)
    return [firstPageIndex, '...', ...middleRange, '...', lastPageIndex]
  }

  return []
})

const goTo = (page: number | string) => {
  if (typeof page === 'number' && page >= 1 && page <= props.totalPages && page !== props.modelValue) {
    emit('update:modelValue', page)
  }
}

const next = () => {
  if (props.modelValue < props.totalPages) goTo(props.modelValue + 1)
}

const prev = () => {
  if (props.modelValue > 1) goTo(props.modelValue - 1)
}
</script>

<template>
  <nav class="flex items-center gap-1" aria-label="Pagination">
    <!-- Previous Button -->
    <button
      type="button"
      class="inline-flex items-center justify-center w-8 h-8 rounded-md text-[var(--color-text-secondary)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
      :class="modelValue <= 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)]'"
      :disabled="modelValue <= 1"
      @click="prev"
      aria-label="Previous page"
    >
      <ChevronLeft class="w-4 h-4" />
    </button>

    <!-- Page Numbers -->
    <template v-for="(page, i) in paginationRange" :key="i">
      <button
        v-if="page !== '...'"
        type="button"
        class="inline-flex items-center justify-center min-w-[32px] h-8 px-2 rounded-md text-[14px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
        :class="page === modelValue 
          ? 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)]' 
          : 'text-[var(--color-text-primary)] hover:bg-[var(--color-gray-100)]'"
        :aria-current="page === modelValue ? 'page' : undefined"
        @click="goTo(page)"
      >
        {{ page }}
      </button>
      
      <span
        v-else
        class="inline-flex items-center justify-center w-8 h-8 text-[var(--color-gray-400)]"
        aria-hidden="true"
      >
        <MoreHorizontal class="w-4 h-4" />
      </span>
    </template>

    <!-- Next Button -->
    <button
      type="button"
      class="inline-flex items-center justify-center w-8 h-8 rounded-md text-[var(--color-text-secondary)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
      :class="modelValue >= totalPages ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)]'"
      :disabled="modelValue >= totalPages"
      @click="next"
      aria-label="Next page"
    >
      <ChevronRight class="w-4 h-4" />
    </button>
  </nav>
</template>

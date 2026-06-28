<script setup lang="ts">
import { computed, useSlots } from 'vue'

defineOptions({ name: 'DsCard' })

const props = withDefaults(defineProps<{
  variant?: 'default' | 'elevated' | 'flat'
  padding?: string // override internal padding, e.g., 'p-4'
  hoverable?: boolean
  title?: string
  icon?: any
}>(), {
  variant: 'default',
  hoverable: false,
})

const slots = useSlots()



const variantClasses = computed(() => {
  const variants = {
    default: 'bg-white border border-[var(--color-border)]',
    elevated: 'bg-white shadow-sm',
    flat: 'bg-[var(--color-gray-50)]',
  }
  return variants[props.variant]
})
</script>

<template>
  <div
    class="rounded-lg overflow-hidden transition-all duration-300 ease-[var(--ease-spring)] flex flex-col"
    :class="[
      variantClasses,
      hoverable ? 'hover:shadow-lg hover:-translate-y-1 cursor-pointer' : '',
    ]"
  >
    <div
      v-if="slots.header || title"
      class="border-b border-[var(--color-border)] px-4 py-3 shrink-0 flex items-center gap-3"
    >
      <slot name="header">
        <component v-if="icon" :is="icon" class="w-5 h-5 text-[var(--color-text-secondary)] shrink-0" aria-hidden="true" />
        <h3 v-if="title" class="font-semibold text-[15px] text-[var(--color-text-primary)] leading-none flex-1">{{ title }}</h3>
      </slot>
    </div>

    <div class="flex-1" :class="padding || 'p-4'">
      <slot />
    </div>

    <div
      v-if="slots.footer"
      class="border-t border-[var(--color-border)] px-4 py-3 bg-[var(--color-surface-page)]/30 shrink-0"
    >
      <slot name="footer" />
    </div>
  </div>
</template>

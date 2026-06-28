<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsTabs' })

export interface TabItem {
  key: string
  label: string
  icon?: any
  badge?: string | number
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  modelValue: string
  items: TabItem[]
  variant?: 'underline' | 'pill'
}>(), {
  variant: 'underline'
})

const emit = defineEmits<{
  'update:modelValue': [key: string]
}>()

const selectTab = (key: string) => {
  emit('update:modelValue', key)
}
</script>

<template>
  <div class="flex flex-col w-full">
    <!-- Tab List -->
    <div
      class="flex items-center gap-2 overflow-x-auto"
      :class="variant === 'underline' ? 'border-b border-[var(--color-border)]' : ''"
      role="tablist"
    >
      <button
        v-for="item in items"
        :key="item.key"
        type="button"
        role="tab"
        :aria-selected="modelValue === item.key"
        :aria-disabled="item.disabled"
        :disabled="item.disabled"
        class="relative flex items-center justify-center gap-2 px-4 py-2 text-[14px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2 shrink-0"
        :class="[
          item.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:text-[var(--color-text-primary)]',
          modelValue === item.key
            ? (variant === 'pill' ? 'bg-[var(--color-gray-100)] text-[var(--color-text-primary)] font-medium rounded-md' : 'text-[var(--color-text-primary)] font-medium')
            : 'text-[var(--color-text-secondary)]',
          variant === 'pill' && !item.disabled && modelValue !== item.key ? 'hover:bg-[var(--color-gray-50)] rounded-md' : ''
        ]"
        @click="selectTab(item.key)"
      >
        <component v-if="item.icon" :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{{ item.label }}</span>
        <span
          v-if="item.badge !== undefined"
          class="ml-1 inline-flex items-center justify-center px-1.5 py-0.5 rounded-full text-[10px] font-medium"
          :class="modelValue === item.key ? 'bg-[var(--color-gray-200)] text-[var(--color-gray-800)]' : 'bg-[var(--color-gray-100)] text-[var(--color-gray-500)]'"
        >
          {{ item.badge }}
        </span>

        <!-- Underline Active Indicator -->
        <div
          v-if="variant === 'underline' && modelValue === item.key"
          class="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--color-accent)] rounded-t-sm"
        ></div>
      </button>
    </div>

    <!-- Tab Panels -->
    <div class="mt-4 outline-none">
      <slot></slot>
    </div>
  </div>
</template>

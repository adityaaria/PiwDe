<script setup lang="ts">
import { computed } from 'vue'
import { Info, CheckCircle, AlertTriangle, XCircle, X } from 'lucide-vue-next'

defineOptions({ name: 'DsAlert' })

const props = withDefaults(defineProps<{
  variant?: 'info' | 'success' | 'warning' | 'error'
  title: string
  description?: string
  dismissible?: boolean
}>(), {
  variant: 'info',
  dismissible: false
})

const emit = defineEmits<{
  'click:close': []
}>()

const variantStyles = computed(() => {
  const styles = {
    info: {
      wrapper: 'bg-[var(--color-status-todo-bg)] border-[var(--color-gray-200)]',
      icon: 'text-[var(--color-text-secondary)]',
      title: 'text-[var(--color-text-primary)]',
      desc: 'text-[var(--color-text-secondary)]'
    },
    success: {
      wrapper: 'bg-[var(--color-status-done-bg)] border-[#bbf7d0]',
      icon: 'text-[var(--color-status-done-text)]',
      title: 'text-[#166534]',
      desc: 'text-[var(--color-status-done-text)]'
    },
    warning: {
      wrapper: 'bg-[var(--color-status-progress-bg)] border-[#fef08a]',
      icon: 'text-[var(--color-status-progress-text)]',
      title: 'text-[#854d0e]',
      desc: 'text-[var(--color-status-progress-text)]'
    },
    error: {
      wrapper: 'bg-[var(--color-status-blocked-bg)] border-[#fecaca]',
      icon: 'text-[var(--color-status-blocked-text)]',
      title: 'text-[#991b1b]',
      desc: 'text-[var(--color-status-blocked-text)]'
    }
  }
  return styles[props.variant]
})

const IconComponent = computed(() => {
  const icons = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle,
    error: XCircle
  }
  return icons[props.variant]
})
</script>

<template>
  <div
    class="flex items-start p-3 sm:p-4 rounded-md border"
    :class="variantStyles.wrapper"
    role="alert"
  >
    <!-- Icon -->
    <div class="shrink-0 mr-3">
      <component
        :is="IconComponent"
        class="w-5 h-5"
        :class="variantStyles.icon"
        aria-hidden="true"
      />
    </div>

    <!-- Content -->
    <div class="flex-1 min-w-0 mr-2 pt-0.5">
      <h3 class="text-[14px] font-semibold" :class="variantStyles.title">
        {{ title }}
      </h3>
      <p
        v-if="description"
        class="mt-1 text-[13px] leading-relaxed"
        :class="variantStyles.desc"
      >
        {{ description }}
      </p>
      <!-- Optional slot for actions -->
      <div v-if="$slots.default" class="mt-3">
        <slot></slot>
      </div>
    </div>

    <!-- Close Button -->
    <div v-if="dismissible" class="shrink-0 ml-auto">
      <button
        type="button"
        class="inline-flex rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-[var(--color-border-focus)] transition-colors"
        :class="[variantStyles.icon, 'hover:bg-black/5']"
        aria-label="Dismiss alert"
        @click="emit('click:close')"
      >
        <X class="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'
import { Loader2 } from 'lucide-vue-next'

defineOptions({ name: 'DsButton' })

const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  icon?: Component
  iconPosition?: 'left' | 'right'
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  iconPosition: 'left',
  type: 'button'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const variantClasses = computed(() => {
  const variants: Record<string, string> = {
    primary: 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] hover:shadow-md hover:-translate-y-[1px]',
    secondary: 'bg-[var(--color-surface-base)] text-[var(--color-text-primary)] border border-[var(--color-border)] hover:bg-[var(--color-surface-nav-hover)] hover:shadow-sm hover:-translate-y-[1px]',
    ghost: 'bg-transparent text-[var(--color-text-primary)] hover:bg-[var(--color-surface-nav-hover)] border border-transparent',
    danger: 'bg-[var(--color-progress-fill)] text-white hover:opacity-90 hover:shadow-md hover:-translate-y-[1px]',
    link: 'bg-transparent text-[var(--color-accent)] hover:underline p-0 border-none',
  }
  return variants[props.variant]
})

const sizeClasses = computed(() => {
  if (props.variant === 'link') return 'h-auto text-[14px]'
  const sizes: Record<string, string> = {
    sm: 'h-[28px] text-[12px] px-3',
    md: 'h-[32px] text-[13px] px-4',
    lg: 'h-[36px] text-[14px] px-5',
  }
  return sizes[props.size]
})

const isDisabled = computed(() => props.disabled || props.loading)

function handleClick(event: MouseEvent) {
  if (!isDisabled.value) {
    emit('click', event)
  }
}


</script>

<template>
  <button
    :type="type"
    :class="[
      'inline-flex items-center justify-center font-medium transition-all duration-300 ease-[var(--ease-spring)] rounded-md',
      'active:scale-[0.97] active:duration-100',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-1',
      variantClasses,
      sizeClasses,
      {
        'opacity-40 pointer-events-none': isDisabled,
      }
    ]"
    :disabled="isDisabled"
    :aria-disabled="isDisabled"
    :aria-busy="loading"
    @click="handleClick"
  >
    <Loader2 v-if="loading" class="animate-spin w-4 h-4 mr-2" aria-hidden="true" />
    <span v-else-if="($slots.icon || icon) && iconPosition === 'left'" class="mr-2 inline-flex items-center">
      <slot name="icon">
        <component :is="icon" class="w-4 h-4" aria-hidden="true" />
      </slot>
    </span>
    <slot />
    <span v-if="($slots.icon || icon) && iconPosition === 'right' && !loading" class="ml-2 inline-flex items-center">
      <slot name="icon">
        <component :is="icon" class="w-4 h-4" aria-hidden="true" />
      </slot>
    </span>
  </button>
</template>

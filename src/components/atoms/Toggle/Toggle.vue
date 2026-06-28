<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsToggle' })

const props = withDefaults(defineProps<{
  modelValue?: boolean
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
}>(), {
  modelValue: false,
  size: 'md',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [val: boolean]
}>()

const sizeClasses = computed(() => {
  const sizes = {
    sm: { track: 'w-[28px] h-[16px]', thumb: 'w-[12px] h-[12px]', translate: 'translate-x-[12px]' },
    md: { track: 'w-[36px] h-[20px]', thumb: 'w-[16px] h-[16px]', translate: 'translate-x-[16px]' },
    lg: { track: 'w-[44px] h-[24px]', thumb: 'w-[20px] h-[20px]', translate: 'translate-x-[20px]' },
  }
  return sizes[props.size]
})

const toggle = () => {
  if (!props.disabled) {
    emit('update:modelValue', !props.modelValue)
  }
}
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :disabled="disabled"
    class="relative inline-flex items-center rounded-full shrink-0 cursor-pointer transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2"
    :class="[
      sizeClasses.track,
      modelValue ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-gray-300)]',
      disabled ? 'opacity-50 cursor-not-allowed' : ''
    ]"
    @click="toggle"
  >
    <span class="sr-only">Toggle switch</span>
    <span
      aria-hidden="true"
      class="inline-block bg-white rounded-full shadow pointer-events-none transition-transform duration-150 ease-in-out translate-x-[2px]"
      :class="[
        sizeClasses.thumb,
        modelValue ? sizeClasses.translate : ''
      ]"
    ></span>
  </button>
</template>

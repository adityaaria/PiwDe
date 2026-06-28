<script setup lang="ts">
import { computed, type Component } from 'vue'

defineOptions({ name: 'DsInput' })

const props = withDefaults(defineProps<{
  modelValue?: string | number
  type?: string
  placeholder?: string
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  error?: boolean
  errorMessage?: string
  prefixIcon?: Component
  suffixIcon?: Component
  prefixText?: string
  suffixText?: string
}>(), {
  modelValue: '',
  type: 'text',
  size: 'md',
  disabled: false,
  error: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm': return 'h-[32px] text-[13px]'
    case 'lg': return 'h-[40px] text-[15px]'
    case 'md':
    default: return 'h-[36px] text-[14px]'
  }
})

const onInput = (e: Event) => {
  emit('update:modelValue', (e.target as HTMLInputElement).value)
}
</script>

<template>
  <div class="flex flex-col w-full">
    <div
      class="relative flex items-center w-full bg-[var(--color-surface-base)] border rounded-md transition-all duration-300 ease-[var(--ease-spring)]"
      :class="[
        sizeClasses,
        error ? 'border-red-500' : 'border-[var(--color-border)] focus-within:border-[var(--color-border-focus)] focus-within:ring-2 focus-within:ring-[var(--color-border-focus)]/20 focus-within:ring-offset-1',
        { 'opacity-50 pointer-events-none bg-[var(--color-gray-50)]': disabled }
      ]"
    >
      <!-- Prefix -->
      <div v-if="prefixIcon || prefixText" class="flex items-center justify-center h-full px-3 border-r border-[var(--color-border)] text-[var(--color-gray-500)]">
        <component v-if="prefixIcon" :is="prefixIcon" class="w-4 h-4" aria-hidden="true" />
        <span v-else-if="prefixText" class="text-[13px] whitespace-nowrap">{{ prefixText }}</span>
      </div>
      
      <!-- Input -->
      <input
        :type="type"
        :value="modelValue"
        @input="onInput"
        :placeholder="placeholder"
        :disabled="disabled"
        class="flex-1 w-full h-full px-3 bg-transparent border-none outline-none text-[var(--color-text-primary)] placeholder:text-[var(--color-gray-400)]"
        :aria-invalid="error"
        :aria-describedby="error && errorMessage ? 'error-message' : undefined"
      />
      
      <!-- Suffix -->
      <div v-if="suffixIcon || suffixText" class="flex items-center justify-center h-full px-3 border-l border-[var(--color-border)] text-[var(--color-gray-500)]">
        <component v-if="suffixIcon" :is="suffixIcon" class="w-4 h-4" aria-hidden="true" />
        <span v-else-if="suffixText" class="text-[13px] whitespace-nowrap">{{ suffixText }}</span>
      </div>
    </div>
    
    <!-- Error message -->
    <span v-if="error && errorMessage" id="error-message" class="mt-1.5 text-[12px] text-red-500 font-medium">
      {{ errorMessage }}
    </span>
  </div>
</template>

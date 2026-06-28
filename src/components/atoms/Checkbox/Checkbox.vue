<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsCheckbox' })

const props = withDefaults(defineProps<{
  modelValue?: boolean | any[]
  value?: any
  label?: string
  indeterminate?: boolean
  disabled?: boolean
}>(), {
  modelValue: false,
  disabled: false,
  indeterminate: false
})

const emit = defineEmits<{
  'update:modelValue': [val: any]
}>()

const isChecked = computed(() => {
  if (Array.isArray(props.modelValue)) {
    return props.modelValue.includes(props.value)
  }
  return !!props.modelValue
})

const handleChange = (e: Event) => {
  if (props.disabled) return
  const target = e.target as HTMLInputElement
  const checked = target.checked

  if (Array.isArray(props.modelValue)) {
    const newValue = [...props.modelValue]
    if (checked) {
      newValue.push(props.value)
    } else {
      const index = newValue.indexOf(props.value)
      if (index > -1) newValue.splice(index, 1)
    }
    emit('update:modelValue', newValue)
  } else {
    emit('update:modelValue', checked)
  }
}
</script>

<template>
  <label
    class="inline-flex items-start group"
    :class="[disabled ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer']"
  >
    <div class="relative flex items-center justify-center w-4 h-4 mt-0.5 shrink-0">
      <input
        type="checkbox"
        class="peer sr-only"
        :checked="isChecked"
        :disabled="disabled"
        :value="value"
        @change="handleChange"
      />
      <!-- Checkbox Box -->
      <div
        class="w-full h-full rounded-[4px] border-[1.5px] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-border-focus)] peer-focus-visible:ring-offset-1 flex items-center justify-center"
        :class="[
          (isChecked || indeterminate)
            ? 'bg-[var(--color-accent)] border-[var(--color-accent)]'
            : 'bg-white border-[var(--color-gray-300)] group-hover:border-[var(--color-gray-400)]'
        ]"
      >
        <!-- Checkmark / Minus Icon -->
        <svg
          v-if="indeterminate"
          class="w-3 h-3 text-white transition-transform duration-100 ease-out scale-100"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        <svg
          v-else
          class="w-3 h-3 text-white transition-transform duration-100 ease-out"
          :class="isChecked ? 'scale-100' : 'scale-0'"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
    </div>
    
    <span
      v-if="label || $slots.default"
      class="ml-2 text-[14px] text-[var(--color-text-primary)] select-none leading-5"
    >
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

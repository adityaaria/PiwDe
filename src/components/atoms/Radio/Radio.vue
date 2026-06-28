<script setup lang="ts">
import { computed } from 'vue'

defineOptions({ name: 'DsRadio' })

const props = withDefaults(defineProps<{
  modelValue?: any
  value: any
  label?: string
  disabled?: boolean
}>(), {
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [val: any]
}>()

const isChecked = computed(() => {
  return props.modelValue === props.value
})

const handleChange = () => {
  if (!props.disabled) {
    emit('update:modelValue', props.value)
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
        type="radio"
        class="peer sr-only"
        :checked="isChecked"
        :disabled="disabled"
        :value="value"
        @change="handleChange"
      />
      <!-- Radio Outer Circle -->
      <div
        class="w-full h-full rounded-full border-[1.5px] transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-border-focus)] peer-focus-visible:ring-offset-1 flex items-center justify-center bg-white"
        :class="[
          isChecked
            ? 'border-[var(--color-accent)]'
            : 'border-[var(--color-gray-300)] group-hover:border-[var(--color-gray-400)]'
        ]"
      >
        <!-- Inner Dot -->
        <div
          class="w-2 h-2 rounded-full bg-[var(--color-accent)] transition-transform duration-150 ease-out"
          :class="isChecked ? 'scale-100' : 'scale-0'"
        ></div>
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

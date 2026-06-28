<script setup lang="ts">
import { AlertCircle } from 'lucide-vue-next'
import { computed } from 'vue'

defineOptions({ name: 'DsFormGroup' })

const props = withDefaults(defineProps<{
  label?: string
  required?: boolean
  hint?: string
  error?: string
}>(), {
  required: false
})
</script>

<template>
  <div class="flex flex-col w-full">
    <!-- Label -->
    <label v-if="label" class="mb-1.5 flex items-center text-[13px] font-medium text-[var(--color-gray-700)]">
      {{ label }}
      <span v-if="required" class="text-red-500 ml-1" aria-hidden="true">*</span>
    </label>

    <!-- Control Slot -->
    <slot></slot>

    <!-- Error or Hint -->
    <div v-if="error" class="mt-1.5 flex items-start gap-1 text-[12px] text-red-700">
      <AlertCircle class="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
      <span>{{ error }}</span>
    </div>
    <div v-else-if="hint" class="mt-1.5 text-[12px] text-[var(--color-gray-500)]">
      {{ hint }}
    </div>
  </div>
</template>

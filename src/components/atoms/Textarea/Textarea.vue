<script setup lang="ts">
import { ref, watch, nextTick, onMounted } from 'vue'

defineOptions({ name: 'DsTextarea' })

const props = withDefaults(defineProps<{
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  error?: boolean
  autoResize?: boolean
  rows?: number
}>(), {
  modelValue: '',
  disabled: false,
  error: false,
  autoResize: false,
  rows: 3
})

const emit = defineEmits<{
  'update:modelValue': [val: string]
}>()

const textareaRef = ref<HTMLTextAreaElement | null>(null)

const handleInput = (e: Event) => {
  const target = e.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
  if (props.autoResize) {
    adjustHeight()
  }
}

const adjustHeight = () => {
  if (textareaRef.value && props.autoResize) {
    textareaRef.value.style.height = 'auto'
    textareaRef.value.style.height = `${textareaRef.value.scrollHeight + 2}px`
  }
}

watch(() => props.modelValue, () => {
  if (props.autoResize) {
    nextTick(adjustHeight)
  }
})

onMounted(() => {
  if (props.autoResize) {
    nextTick(adjustHeight)
  }
})
</script>

<template>
  <textarea
    ref="textareaRef"
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :rows="rows"
    class="block w-full min-h-[80px] bg-white border rounded-md text-[14px] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:ring-2 focus:ring-offset-0 px-3 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[
      error
        ? 'border-red-300 focus:border-red-500 focus:ring-red-500/20'
        : 'border-[var(--color-border-strong)] focus:border-[var(--color-border-focus)] focus:ring-[var(--color-border-focus)]/20',
      autoResize ? 'resize-none overflow-hidden' : 'resize-y'
    ]"
    @input="handleInput"
  ></textarea>
</template>

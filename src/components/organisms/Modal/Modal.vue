<script setup lang="ts">
import { computed, watch, onMounted, onUnmounted, ref } from 'vue'
import { X } from 'lucide-vue-next'
import { useFocusTrap } from '@vueuse/integrations/useFocusTrap'

defineOptions({ name: 'DsModal' })

const props = withDefaults(defineProps<{
  modelValue: boolean
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  title?: string
  icon?: any
  persistent?: boolean
}>(), {
  size: 'md',
  persistent: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'close': []
  'confirm': []
}>()



const modalRef = ref<HTMLElement | null>(null)
const { activate, deactivate } = useFocusTrap(modalRef)

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'w-full max-w-[400px]',
    md: 'w-full max-w-[520px]',
    lg: 'w-full max-w-[680px]',
    xl: 'w-full max-w-[860px]',
    full: 'w-[90vw] max-w-[90vw]'
  }
  return sizes[props.size]
})

const close = () => {
  emit('update:modelValue', false)
  emit('close')
}

const onOverlayClick = () => {
  if (!props.persistent) {
    close()
  }
}

const onEscape = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && props.modelValue) {
    if (!props.persistent) {
      close()
    }
  }
}

watch(() => props.modelValue, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
    setTimeout(() => activate(), 10) // slight delay for transition
    document.addEventListener('keydown', onEscape)
  } else {
    document.body.style.overflow = ''
    deactivate()
    document.removeEventListener('keydown', onEscape)
  }
})

onUnmounted(() => {
  document.body.style.overflow = ''
  deactivate()
  document.removeEventListener('keydown', onEscape)
})
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-150 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-100 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <!-- Overlay -->
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px] p-4 sm:p-6"
        @mousedown.self="onOverlayClick"
      >
        <Transition
          enter-active-class="transition-all duration-150 ease-out"
          enter-from-class="opacity-0 scale-95"
          enter-to-class="opacity-100 scale-100"
          leave-active-class="transition-all duration-100 ease-in"
          leave-from-class="opacity-100 scale-100"
          leave-to-class="opacity-0 scale-95"
        >
          <!-- Panel -->
          <div
            v-if="modelValue"
            ref="modalRef"
            class="bg-white rounded-lg shadow-[--shadow-modal] flex flex-col max-h-full outline-none"
            :class="sizeClasses"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="title ? 'modal-title' : undefined"
            tabindex="-1"
          >
            <!-- Header -->
            <div
              v-if="$slots.header || title"
              class="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)]"
            >
              <slot name="header">
                <div class="flex items-center gap-3 flex-1">
                  <component v-if="icon" :is="icon" class="w-5 h-5 text-[var(--color-text-secondary)] shrink-0" aria-hidden="true" />
                  <h2 id="modal-title" class="text-[16px] font-semibold text-[var(--color-text-primary)] leading-none">{{ title }}</h2>
                </div>
              </slot>
              <button
                type="button"
                class="inline-flex rounded-md p-1 ml-auto text-[var(--color-text-tertiary)] hover:bg-black/5 hover:text-[var(--color-text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
                aria-label="Close modal"
                @click="close"
              >
                <X class="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <!-- Body -->
            <div class="px-6 py-5 overflow-y-auto max-h-[60vh]">
              <slot></slot>
            </div>

            <!-- Footer -->
            <div
              v-if="$slots.footer"
              class="flex items-center justify-end gap-2 px-6 py-4 border-t border-[var(--color-border)] bg-[var(--color-surface-page)]/50 rounded-b-xl"
            >
              <slot name="footer"></slot>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

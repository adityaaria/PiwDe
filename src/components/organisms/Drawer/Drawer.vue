<script setup lang="ts">
import { computed, watch, onMounted, onUnmounted, ref } from 'vue'
import { X } from 'lucide-vue-next'
import { useFocusTrap } from '@vueuse/integrations/useFocusTrap'

defineOptions({ name: 'DsDrawer' })

const props = withDefaults(defineProps<{
  modelValue: boolean
  position?: 'right' | 'left' | 'bottom'
  size?: 'sm' | 'md' | 'lg'
  variant?: 'edge' | 'floating'
  title?: string
  icon?: any
  persistent?: boolean
}>(), {
  position: 'right',
  size: 'md',
  variant: 'edge',
  persistent: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'close': []
}>()

const drawerRef = ref<HTMLElement | null>(null)
const { activate, deactivate } = useFocusTrap(drawerRef)

const sizeClasses = computed(() => {
  const isFloating = props.variant === 'floating'
  if (props.position === 'bottom') {
    const heights: Record<string, string> = {
      sm: 'h-[40vh]',
      md: 'h-[60vh]',
      lg: 'h-[80vh]',
    }
    const width = isFloating ? 'w-[calc(100%-2rem)]' : 'w-full'
    return `${heights[props.size]} ${width}`
  } else {
    const widths: Record<string, string> = {
      sm: 'w-[320px]',
      md: 'w-[480px]',
      lg: 'w-[640px]',
    }
    const height = isFloating ? 'h-[calc(100%-2rem)]' : 'h-full'
    return `${widths[props.size]} max-w-[calc(100%-2rem)] ${height}`
  }
})

const positionClasses = computed(() => {
  if (props.variant === 'floating') {
    if (props.position === 'right') return 'inset-y-0 right-0 my-4 mr-4 rounded-lg border border-[var(--color-border)]'
    if (props.position === 'left') return 'inset-y-0 left-0 my-4 ml-4 rounded-lg border border-[var(--color-border)]'
    if (props.position === 'bottom') return 'inset-x-0 bottom-0 mx-4 mb-4 rounded-lg border border-[var(--color-border)]'
  } else {
    if (props.position === 'right') return 'inset-y-0 right-0 border-l border-[var(--color-border)]'
    if (props.position === 'left') return 'inset-y-0 left-0 border-r border-[var(--color-border)]'
    if (props.position === 'bottom') return 'inset-x-0 bottom-0 border-t border-[var(--color-border)] rounded-t-xl'
  }
  return ''
})

const transitionClasses = computed(() => {
  const isF = props.variant === 'floating'
  if (props.position === 'right') {
    return {
      enterFrom: isF ? 'translate-x-[calc(100%+2rem)]' : 'translate-x-full',
      leaveTo: isF ? 'translate-x-[calc(100%+2rem)]' : 'translate-x-full'
    }
  }
  if (props.position === 'left') {
    return {
      enterFrom: isF ? '-translate-x-[calc(100%+2rem)]' : '-translate-x-full',
      leaveTo: isF ? '-translate-x-[calc(100%+2rem)]' : '-translate-x-full'
    }
  }
  if (props.position === 'bottom') {
    return {
      enterFrom: isF ? 'translate-y-[calc(100%+2rem)]' : 'translate-y-full',
      leaveTo: isF ? 'translate-y-[calc(100%+2rem)]' : 'translate-y-full'
    }
  }
  return { enterFrom: '', leaveTo: '' }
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
    setTimeout(() => activate(), 10)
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
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <!-- Overlay -->
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px]"
        @mousedown="onOverlayClick"
      ></div>
    </Transition>

    <Transition
      enter-active-class="transition-transform duration-300 ease-out"
      :enter-from-class="transitionClasses.enterFrom"
      enter-to-class="translate-x-0 translate-y-0"
      leave-active-class="transition-transform duration-200 ease-in"
      leave-from-class="translate-x-0 translate-y-0"
      :leave-to-class="transitionClasses.leaveTo"
    >
      <!-- Panel -->
      <div
        v-if="modelValue"
        ref="drawerRef"
        class="fixed z-50 bg-white shadow-[var(--shadow-modal)] flex flex-col outline-none overflow-hidden"
        :class="[sizeClasses, positionClasses]"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="title ? 'drawer-title' : undefined"
        tabindex="-1"
      >
        <!-- Header -->
        <div
          v-if="$slots.header || title"
          class="flex items-center justify-between px-6 py-5 border-b border-[var(--color-border)] shrink-0"
        >
          <slot name="header">
            <div class="flex items-center gap-3 flex-1">
              <component v-if="icon" :is="icon" class="w-5 h-5 text-[var(--color-text-secondary)] shrink-0" aria-hidden="true" />
              <h2 id="drawer-title" class="text-[16px] font-semibold text-[var(--color-text-primary)] leading-none">{{ title }}</h2>
            </div>
          </slot>
          <button
            type="button"
            class="inline-flex rounded-md p-1 ml-auto text-[var(--color-text-tertiary)] hover:bg-black/5 hover:text-[var(--color-text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            aria-label="Close drawer"
            @click="close"
          >
            <X class="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <!-- Body -->
        <div class="px-6 py-5 overflow-y-auto flex-1">
          <slot></slot>
        </div>

        <!-- Footer -->
        <div
          v-if="$slots.footer"
          class="flex items-center justify-end gap-2 px-6 py-4 border-t border-[var(--color-border)] bg-[var(--color-surface-page)]/50 shrink-0"
        >
          <slot name="footer"></slot>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

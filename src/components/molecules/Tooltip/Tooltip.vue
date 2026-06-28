<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { useFloating, offset, flip, shift, arrow, type Placement } from '@floating-ui/vue'

defineOptions({ name: 'DsTooltip' })

const props = withDefaults(defineProps<{
  content?: string
  placement?: Placement
  delay?: number
  disabled?: boolean
}>(), {
  placement: 'top',
  delay: 50,
  disabled: false
})

const isVisible = ref(false)
let timeoutId: number | null = null

const triggerRef = ref<HTMLElement | null>(null)
const floatingRef = ref<HTMLElement | null>(null)
const arrowRef = ref<HTMLElement | null>(null)

const { floatingStyles, middlewareData, placement: currentPlacement } = useFloating(triggerRef, floatingRef, {
  placement: props.placement,
  whileElementsMounted: undefined, // Add autoUpdate if needed, but for simple tooltip static is fine
  middleware: [
    offset(8),
    flip(),
    shift({ padding: 8 }),
    arrow({ element: arrowRef })
  ]
})

const show = () => {
  if (props.disabled) return
  if (timeoutId) clearTimeout(timeoutId)
  timeoutId = window.setTimeout(() => {
    isVisible.value = true
  }, props.delay)
}

const hide = () => {
  if (timeoutId) clearTimeout(timeoutId)
  isVisible.value = false
}

onUnmounted(() => {
  if (timeoutId) clearTimeout(timeoutId)
})
</script>

<template>
  <div
    class="inline-flex"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
    ref="triggerRef"
  >
    <slot name="trigger"></slot>
  </div>

  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-120 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-120 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isVisible && !disabled"
        ref="floatingRef"
        :style="floatingStyles"
        class="z-[100] max-w-[240px] px-2 py-1 bg-gray-900 text-white text-[12px] font-medium leading-relaxed rounded-md shadow-sm pointer-events-none"
        role="tooltip"
      >
        <slot>{{ content }}</slot>
        
        <!-- Arrow -->
        <div
          ref="arrowRef"
          class="absolute w-2 h-2 bg-gray-900 rotate-45"
          :style="{
            left: middlewareData.arrow?.x != null ? `${middlewareData.arrow.x}px` : '',
            top: middlewareData.arrow?.y != null ? `${middlewareData.arrow.y}px` : '',
            [currentPlacement.split('-')[0] === 'top' ? 'bottom' :
             currentPlacement.split('-')[0] === 'bottom' ? 'top' :
             currentPlacement.split('-')[0] === 'left' ? 'right' : 'left']: '-4px'
          }"
        ></div>
      </div>
    </Transition>
  </Teleport>
</template>

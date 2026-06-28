<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { X, CheckCircle, Info, AlertTriangle, XCircle } from 'lucide-vue-next'
import type { Toast } from '../../../composables/useToast'
import { useToast } from '../../../composables/useToast'

defineOptions({ name: 'DsToast' })

const props = defineProps<{
  toast: Toast
}>()

const { dismiss } = useToast()

const iconMap = {
  success: CheckCircle,
  info: Info,
  warning: AlertTriangle,
  error: XCircle
}

const colorMap = {
  success: { 
    wrapper: 'bg-[var(--color-status-done-bg)] border-[#bbf7d0]', 
    icon: 'text-[var(--color-status-done-text)]',
    title: 'text-[#166534]',
    desc: 'text-[var(--color-status-done-text)]'
  },
  info: { 
    wrapper: 'bg-[var(--color-status-todo-bg)] border-[var(--color-gray-200)]', 
    icon: 'text-[var(--color-text-secondary)]',
    title: 'text-[var(--color-text-primary)]',
    desc: 'text-[var(--color-text-secondary)]'
  },
  warning: { 
    wrapper: 'bg-[var(--color-status-progress-bg)] border-[#fef08a]', 
    icon: 'text-[var(--color-status-progress-text)]',
    title: 'text-[#854d0e]',
    desc: 'text-[var(--color-status-progress-text)]'
  },
  error: { 
    wrapper: 'bg-[var(--color-status-blocked-bg)] border-[#fecaca]', 
    icon: 'text-[var(--color-status-blocked-text)]',
    title: 'text-[#991b1b]',
    desc: 'text-[var(--color-status-blocked-text)]'
  }
}

const styles = computed(() => colorMap[props.toast.type])
const IconComponent = computed(() => iconMap[props.toast.type])

// Progress bar logic
const progress = ref(100)
let animationFrameId: number
let startTime: number
let remaining = props.toast.duration
let isPaused = false

const startTimer = () => {
  if (props.toast.duration <= 0) return
  startTime = Date.now()
  
  const tick = () => {
    if (isPaused) {
      startTime = Date.now() - (props.toast.duration - remaining)
      animationFrameId = requestAnimationFrame(tick)
      return
    }
    
    const elapsed = Date.now() - startTime
    remaining = props.toast.duration - elapsed
    progress.value = Math.max(0, (remaining / props.toast.duration) * 100)
    
    if (remaining > 0) {
      animationFrameId = requestAnimationFrame(tick)
    }
  }
  
  animationFrameId = requestAnimationFrame(tick)
}

const pauseTimer = () => {
  isPaused = true
}

const resumeTimer = () => {
  isPaused = false
}

onMounted(() => {
  startTimer()
})

onUnmounted(() => {
  cancelAnimationFrame(animationFrameId)
})
</script>

<template>
  <div
    class="relative flex border rounded-md shadow-[var(--shadow-dropdown)] w-full overflow-hidden transition-all duration-300"
    :class="styles.wrapper"
    @mouseenter="pauseTimer"
    @mouseleave="resumeTimer"
  >
    <!-- Content Wrapper -->
    <div class="flex items-start p-4 w-full">
      <!-- Icon -->
      <div class="shrink-0 mr-3 mt-0.5">
        <component :is="IconComponent" class="w-4 h-4" :class="styles.icon" aria-hidden="true" />
      </div>

      <!-- Text -->
      <div class="flex-1 min-w-0 mr-4">
        <h4 class="text-[14px] font-semibold" :class="styles.title">{{ toast.title }}</h4>
        <p v-if="toast.description" class="mt-1 text-[13px] leading-relaxed" :class="styles.desc">
          {{ toast.description }}
        </p>
      </div>

      <!-- Close Button -->
      <div v-if="toast.dismissible" class="shrink-0">
        <button
          type="button"
          class="inline-flex rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)] transition-colors"
          :class="[styles.icon, 'hover:bg-black/5']"
          @click="dismiss(toast.id)"
        >
          <span class="sr-only">Close</span>
          <X class="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Progress Bar -->
    <div
      v-if="toast.duration > 0"
      class="absolute bottom-0 left-0 h-[2px] bg-black/10 transition-all duration-100 ease-linear"
      :style="{ width: `${progress}%` }"
    ></div>
  </div>
</template>

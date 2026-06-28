<script setup lang="ts">
import { useToast } from '../../../composables/useToast'
import Toast from './Toast.vue'

defineOptions({ name: 'DsToastContainer' })

const { toasts } = useToast()
</script>

<template>
  <!-- Global Container for Toasts -->
  <div
    aria-live="assertive"
    class="fixed inset-0 flex px-4 py-6 pointer-events-none sm:p-6 sm:items-start sm:justify-end z-[100]"
  >
    <div class="w-full flex flex-col items-center space-y-4 sm:items-end sm:w-[320px]">
      <TransitionGroup
        enter-active-class="transform ease-out duration-300 transition"
        enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
        enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
        leave-active-class="transition ease-in duration-100"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="w-full max-w-sm pointer-events-auto"
        >
          <Toast :toast="toast" />
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

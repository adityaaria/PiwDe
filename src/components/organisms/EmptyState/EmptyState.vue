<script setup lang="ts">
import { computed } from 'vue'
import { Inbox } from 'lucide-vue-next'

defineOptions({ name: 'DsEmptyState' })

const props = withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
  title: string
  description?: string
  icon?: any
}>(), {
  size: 'md',
})



const sizeClasses = computed(() => {
  const sizes = {
    sm: { wrapper: 'p-6', icon: 'w-8 h-8 mb-2', title: 'text-[14px]', desc: 'text-[13px] mt-1' },
    md: { wrapper: 'p-10', icon: 'w-12 h-12 mb-4', title: 'text-[16px]', desc: 'text-[14px] mt-2' },
    lg: { wrapper: 'p-16', icon: 'w-16 h-16 mb-6', title: 'text-[20px]', desc: 'text-[16px] mt-3' },
  }
  return sizes[props.size]
})
</script>

<template>
  <div
    class="flex flex-col items-center justify-center text-center w-full"
    :class="sizeClasses.wrapper"
  >
    <!-- Illustration / Icon -->
    <slot name="illustration">
      <div
        class="flex items-center justify-center rounded-full bg-[var(--color-gray-100)] text-[var(--color-gray-400)]"
        :class="sizeClasses.icon.replace('mb-', '')"
        :style="{ marginBottom: sizeClasses.icon.split(' ').find(c => c.startsWith('mb-'))?.replace('mb-', '') + 'px' }"
      >
        <component :is="icon || Inbox" class="w-1/2 h-1/2" aria-hidden="true" />
      </div>
    </slot>

    <!-- Title -->
    <h3 class="font-medium text-[var(--color-text-primary)]" :class="sizeClasses.title">
      {{ title }}
    </h3>

    <!-- Description -->
    <p
      v-if="description"
      class="text-[var(--color-text-secondary)] max-w-sm"
      :class="sizeClasses.desc"
    >
      {{ description }}
    </p>

    <!-- Actions -->
    <div v-if="$slots.action" class="mt-6">
      <slot name="action"></slot>
    </div>
  </div>
</template>

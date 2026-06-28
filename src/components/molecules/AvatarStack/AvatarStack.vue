<script setup lang="ts">
import { computed } from 'vue'
import Avatar from '../../atoms/Avatar/Avatar.vue'

defineOptions({ name: 'DsAvatarStack' })

interface User {
  name: string
  src?: string
}

const props = withDefaults(defineProps<{
  users?: User[]
  max?: number
}>(), {
  users: () => [],
  max: 4
})

const visibleUsers = computed(() => {
  return props.users.slice(0, props.max)
})

const remainingCount = computed(() => {
  return Math.max(0, props.users.length - props.max)
})
</script>

<template>
  <div class="flex items-center">
    <div
      v-for="(user, index) in visibleUsers"
      :key="index"
      class="relative rounded-full ring-2 ring-white"
      :class="{ '-ml-2': index > 0 }"
    >
      <Avatar
        :src="user.src"
        :name="user.name"
        size="28"
      />
    </div>
    
    <div
      v-if="remainingCount > 0"
      class="relative flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-gray-200)] text-[var(--color-gray-700)] text-[11px] font-medium ring-2 ring-white -ml-2"
    >
      +{{ remainingCount }}
    </div>
  </div>
</template>

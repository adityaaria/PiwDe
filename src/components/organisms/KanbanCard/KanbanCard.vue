<script setup lang="ts">
import { MoreHorizontal, Calendar, Paperclip, MessageSquare } from 'lucide-vue-next'
import AvatarStack from '../../molecules/AvatarStack/AvatarStack.vue'
import ProgressBar from '../../molecules/ProgressBar/ProgressBar.vue'

defineOptions({ name: 'DsKanbanCard' })

export interface KanbanCardProps {
  title: string
  description?: string
  progress?: { current: number; total: number; color?: 'red' | 'done' | 'accent' }
  users?: { name: string; src?: string }[]
  date?: string
  attachments?: number
  comments?: number
}

defineProps<KanbanCardProps>()

const emit = defineEmits<{
  'click:menu': []
  'click:card': []
}>()
</script>

<template>
  <div
    class="group flex flex-col bg-white border border-[var(--color-border)] rounded-lg p-4 transition-shadow hover:shadow-sm cursor-pointer focus-within:ring-2 focus-within:ring-[var(--color-border-focus)] focus-within:border-transparent outline-none"
    @click="emit('click:card')"
    tabindex="0"
  >
    <!-- Header -->
    <div class="flex items-start justify-between mb-3 gap-2">
      <h4 class="text-[14px] font-medium text-[var(--color-text-primary)] leading-snug break-words">
        {{ title }}
      </h4>
      <button
        type="button"
        class="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 p-1 rounded transition-opacity text-[var(--color-gray-400)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-gray-50)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
        aria-label="Options"
        @click.stop="emit('click:menu')"
      >
        <MoreHorizontal class="w-4 h-4" aria-hidden="true" />
      </button>
    </div>

    <!-- Description -->
    <p
      v-if="description"
      class="text-[13px] text-[var(--color-text-secondary)] mb-3 line-clamp-2 leading-relaxed"
    >
      {{ description }}
    </p>

    <!-- Progress -->
    <div v-if="progress" class="mb-3">
      <div class="flex justify-between items-center mb-1.5">
        <span class="text-[12px] font-medium text-[var(--color-text-secondary)]">Progress</span>
        <span class="text-[12px] text-[var(--color-text-secondary)]">{{ progress.current }}/{{ progress.total }}</span>
      </div>
      <ProgressBar
        :value="progress.current"
        :max="progress.total"
        :color="progress.color || 'red'"
        slim
      />
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between mt-auto pt-1">
      <AvatarStack v-if="users && users.length" :users="users" :max="3" />
      <div v-else></div>

      <div class="flex items-center gap-3 text-[var(--color-gray-400)]">
        <div v-if="date" class="flex items-center gap-1 text-[12px]">
          <Calendar class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ date }}</span>
        </div>
        <div v-if="attachments" class="flex items-center gap-1 text-[12px]">
          <Paperclip class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ attachments }}</span>
        </div>
        <div v-if="comments" class="flex items-center gap-1 text-[12px]">
          <MessageSquare class="w-3.5 h-3.5" aria-hidden="true" />
          <span>{{ comments }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

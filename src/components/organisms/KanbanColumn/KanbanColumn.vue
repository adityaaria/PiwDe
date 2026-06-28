<script setup lang="ts">
import { MoreHorizontal, Plus } from 'lucide-vue-next'
import KanbanCard, { type KanbanCardProps } from '../KanbanCard/KanbanCard.vue'

defineOptions({ name: 'DsKanbanColumn' })

export interface KanbanColumnProps {
  title: string
  count?: number
  cards?: (KanbanCardProps & { id: string | number })[]
}

defineProps<KanbanColumnProps>()

const emit = defineEmits<{
  'click:add': []
  'click:menu': []
  'click:card': [id: string | number]
}>()
</script>

<template>
  <div class="flex flex-col w-[300px] shrink-0">
    <!-- Header -->
    <div class="flex items-center justify-between mb-4 px-1">
      <div class="flex items-center gap-2">
        <h3 class="text-[14px] font-semibold text-[var(--color-text-primary)]">{{ title }}</h3>
        <span
          v-if="count !== undefined"
          class="flex items-center justify-center min-w-[20px] h-[20px] px-1 bg-[var(--color-gray-100)] text-[var(--color-gray-500)] text-[11px] font-medium rounded-full"
        >
          {{ count }}
        </span>
      </div>
      <div class="flex items-center gap-1 text-[var(--color-gray-400)]">
        <button
          type="button"
          class="p-1 rounded hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          aria-label="Add new"
          @click="emit('click:add')"
        >
          <Plus class="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          class="p-1 rounded hover:bg-[var(--color-gray-100)] hover:text-[var(--color-text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          aria-label="Column options"
          @click="emit('click:menu')"
        >
          <MoreHorizontal class="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>

    <!-- Cards List -->
    <div class="flex flex-col gap-2">
      <template v-if="cards && cards.length">
        <KanbanCard
          v-for="card in cards"
          :key="card.id"
          v-bind="card"
          @click:card="emit('click:card', card.id)"
        />
      </template>

      <!-- Add New Button -->
      <button
        type="button"
        class="flex items-center gap-2 w-full p-3 mt-1 rounded-lg border border-dashed border-[var(--color-border)] text-[13px] text-[var(--color-text-secondary)] hover:bg-[var(--color-gray-50)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-gray-300)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:border-transparent"
        @click="emit('click:add')"
      >
        <Plus class="w-4 h-4" aria-hidden="true" />
        <span>Add new</span>
      </button>
    </div>
  </div>
</template>

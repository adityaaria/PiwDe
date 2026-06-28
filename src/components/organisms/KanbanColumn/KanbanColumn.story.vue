<script setup lang="ts">
import { ref } from 'vue'
import KanbanColumn from './KanbanColumn.vue'

const cards = ref([
  {
    id: 1,
    title: 'Design System - Foundations',
    description: 'Set up tokens, colors, typography, and spacing in CSS.',
    progress: { current: 3, total: 5, color: 'accent' as const },
    users: [{ name: 'A' }, { name: 'B' }],
    date: 'Oct 12',
    attachments: 2,
    comments: 4
  },
  {
    id: 2,
    title: 'Implement Primitive Components',
    description: 'Build Button, Badge, Tag, and Avatar.',
    progress: { current: 1, total: 4, color: 'red' as const },
    users: [{ name: 'C' }],
    date: 'Oct 15',
    comments: 1
  }
])
</script>

<template>
  <Story title="Data Display/KanbanColumn" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Default">
      <div class="p-8 bg-[var(--color-surface-page)] rounded-md overflow-x-auto">
        <KanbanColumn
          title="To Do"
          :count="2"
          :cards="cards"
        />
      </div>
    </Variant>
  </Story>
</template>

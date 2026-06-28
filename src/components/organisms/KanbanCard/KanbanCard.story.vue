<script setup lang="ts">
import { reactive } from 'vue'
import KanbanCard from './KanbanCard.vue'
import { logEvent } from 'histoire/client'

const state = reactive({
  title: 'Implement Authentication',
  description: 'Set up JWT-based authentication for the new API endpoints. Ensure refresh tokens are securely stored.',
  progressCurrent: 2,
  progressTotal: 5,
  progressColor: 'accent' as 'red' | 'done' | 'accent',
  date: 'Oct 24',
  attachments: 3,
  comments: 12
})

const users = [
  { name: 'Syilla' },
  { name: 'John Doe' },
  { name: 'Alice' },
  { name: 'Bob' }
]
</script>

<template>
  <Story title="Organisms/KanbanCard" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="p-6 bg-[var(--color-surface-page)] min-h-[300px]">
        <KanbanCard
          :title="state.title"
          :description="state.description"
          :progress="{ current: state.progressCurrent, total: state.progressTotal, color: state.progressColor }"
          :users="users"
          :date="state.date"
          :attachments="state.attachments"
          :comments="state.comments"
          @click:card="logEvent('click:card', $event)"
          @click:menu="logEvent('click:menu', $event)"
        />
      </div>
      <template #controls>
        <HstText v-model="state.title" title="Title" />
        <HstText v-model="state.description" title="Description" />
        <HstNumber v-model="state.progressCurrent" title="Progress Current" />
        <HstNumber v-model="state.progressTotal" title="Progress Total" />
        <HstSelect v-model="state.progressColor" title="Progress Color" :options="['red', 'done', 'accent']" />
        <HstText v-model="state.date" title="Date" />
        <HstNumber v-model="state.attachments" title="Attachments Count" />
        <HstNumber v-model="state.comments" title="Comments Count" />
      </template>
    </Variant>

    <Variant title="Minimal">
      <div class="p-6 bg-[var(--color-surface-page)]">
        <KanbanCard
          title="Fix typo in settings page"
        />
      </div>
    </Variant>

    <Variant title="With Progress and Users">
      <div class="p-6 bg-[var(--color-surface-page)]">
        <KanbanCard
          title="Design new landing page"
          description="Create high-fidelity mockups for the marketing site."
          :progress="{ current: 4, total: 4, color: 'done' }"
          :users="users.slice(0, 2)"
        />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# KanbanCard

A card component specifically designed for Kanban boards, issue trackers, and task management interfaces.

## Features
- Interactive hover and focus states
- Optional description with text clamping
- Progress bar integration
- Avatar stack for assignees
- Meta information (date, comments, attachments)
- Options menu trigger

## Key Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | Required | Main title of the card. |
| `description` | `string` | `undefined` | Optional subtext description. |
| `progress` | `{ current: number, total: number, color?: string }` | `undefined` | Progress tracking object. |
| `users` | `{ name: string, src?: string }[]` | `undefined` | List of assigned users. |
| `date` | `string` | `undefined` | Date string to display. |
| `attachments` | `number` | `undefined` | Count of attachments. |
| `comments` | `number` | `undefined` | Count of comments. |
</docs>

<script setup lang="ts">
import { ref } from 'vue'
import Badge from './Badge.vue'

const variant = ref<'progress' | 'done' | 'blocked' | 'todo'>('todo')
const label = ref('Status Badge')
</script>

<template>
  <Story title="Atoms/Badge" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Badge :variant="variant">{{ label }}</Badge>
      </div>
      <template #controls>
        <HstText v-model="label" title="Label" />
        <HstSelect v-model="variant" title="Variant" :options="['todo','progress','done','blocked']" />
      </template>
    </Variant>
    <Variant title="Variants">
      <div class="flex flex-wrap gap-3 p-4 bg-white rounded-md">
        <Badge variant="todo">To Do</Badge>
        <Badge variant="progress">In Progress</Badge>
        <Badge variant="done">Done</Badge>
        <Badge variant="blocked">Blocked</Badge>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Badge

Badges are used to highlight an item's status for quick recognition. 

## When to use

- **To Do**: Represents an item that has not been started yet.
- **In Progress**: Represents an item that is currently being worked on.
- **Done**: Represents an item that has been completed successfully.
- **Blocked**: Represents an item that is blocked and cannot proceed.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'progress' \| 'done' \| 'blocked' \| 'todo'` | `'todo'` | The status variant of the badge. |
</docs>

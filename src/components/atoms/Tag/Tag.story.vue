<script setup lang="ts">
import { ref } from 'vue'
import Tag from './Tag.vue'

const color = ref<'todo' | 'blocked' | 'done' | 'progress'>('todo')
const label = ref('Project Tag')
const removable = ref(true)
</script>

<template>
  <Story title="Atoms/Tag" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Tag :color="color" :label="label" :removable="removable" />
      </div>
      <template #controls>
        <HstText v-model="label" title="Label" />
        <HstSelect v-model="color" title="Color" :options="['todo','blocked','done','progress']" />
        <HstCheckbox v-model="removable" title="Removable" />
      </template>
    </Variant>
    <Variant title="Colors">
      <div class="flex flex-wrap gap-2 p-4 bg-white rounded-md">
        <Tag color="todo" label="Frontend" />
        <Tag color="progress" label="Design" />
        <Tag color="done" label="Backend" />
        <Tag color="blocked" label="Marketing" />
      </div>
    </Variant>
    <Variant title="Removable">
      <div class="flex flex-wrap gap-2 p-4 bg-white rounded-md">
        <Tag color="todo" label="Frontend" removable />
        <Tag color="progress" label="Design" removable />
        <Tag color="done" label="Backend" removable />
        <Tag color="blocked" label="Marketing" removable />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Tag

Tags are used to categorize or organize items, using keywords that describe them.

## When to use

Use Tags to highlight an item's status, or to organize elements into categories. Tags are often used in tables or lists to provide additional context.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `'todo' \| 'blocked' \| 'done' \| 'progress'` | `'todo'` | The visual color variant of the tag. |
| `label` | `string` | `undefined` | The text to display inside the tag. Can also use the default slot. |
| `removable` | `boolean` | `false` | Whether the tag can be removed. Shows an 'x' icon when true. |
</docs>

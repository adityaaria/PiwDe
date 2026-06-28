<script setup lang="ts">
import { ref, computed } from 'vue'
import Breadcrumb from './Breadcrumb.vue'

const currentLevel = ref('Settings')
const depth = ref(3)

const allItems = [
  { label: 'Home', href: '#' },
  { label: 'Projects', href: '#' },
  { label: 'Design System', href: '#' },
  { label: 'Settings' }
]

const dynamicItems = computed(() => {
  const items = allItems.slice(0, depth.value - 1)
  items.push({ label: currentLevel.value, href: undefined })
  return items
})

const items2 = [
  { label: 'Projects', href: '#' },
  { label: 'Design System' },
]

const items3 = [
  { label: 'Projects', href: '#' },
  { label: 'Design System', href: '#' },
  { label: 'Settings' },
]

const items4 = [
  { label: 'Home', href: '#' },
  { label: 'Projects', href: '#' },
  { label: 'Design System', href: '#' },
  { label: 'Settings' },
]
</script>

<template>
  <Story title="Molecules/Breadcrumb">
    <Variant title="Playground">
      <div class="p-6 bg-white rounded-md">
        <Breadcrumb :items="dynamicItems" />
      </div>
      <template #controls>
        <HstNumber v-model="depth" title="Depth" :min="1" :max="4" :step="1" />
        <HstText v-model="currentLevel" title="Current Page Label" />
      </template>
    </Variant>

    <Variant title="2 Levels">
      <div class="p-6 bg-white rounded-md">
        <Breadcrumb :items="items2" />
      </div>
    </Variant>
    <Variant title="3 Levels">
      <div class="p-6 bg-white rounded-md">
        <Breadcrumb :items="items3" />
      </div>
    </Variant>
    <Variant title="4 Levels">
      <div class="p-6 bg-white rounded-md">
        <Breadcrumb :items="items4" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Breadcrumb

The `Breadcrumb` component helps users navigate hierarchical content by displaying the trail of links leading to the current page.

## Props
- **items** (`BreadcrumbItem[]`): An array of objects representing each breadcrumb link. Each object must have a `label` (`string`). Optionally, it can have an `href` (`string`) to make it a clickable link. The last item is treated as the current page and will not act as a link even if `href` is provided.
</docs>

<script setup lang="ts">
import { ref } from 'vue'
import Pagination from './Pagination.vue'

const currentPage = ref(1)
const totalPages = ref(10)
const siblingCount = ref(1)

const page1 = ref(1)
const page2 = ref(5)
const page3 = ref(10)
</script>

<template>
  <Story title="Molecules/Pagination">
    <Variant title="Playground">
      <div class="p-6">
        <Pagination v-model="currentPage" :total-pages="totalPages" :sibling-count="siblingCount" />
        <div class="mt-4 text-sm text-[var(--color-text-secondary)]">Current Page: {{ currentPage }}</div>
      </div>
      <template #controls>
        <HstNumber v-model="currentPage" title="Current Page" :min="1" :max="totalPages" />
        <HstNumber v-model="totalPages" title="Total Pages" :min="1" />
        <HstNumber v-model="siblingCount" title="Sibling Count" :min="0" :max="5" />
      </template>
    </Variant>

    <Variant title="Basic (Few Pages)">
      <div class="p-6">
        <Pagination v-model="page1" :total-pages="5" />
      </div>
    </Variant>

    <Variant title="With Ellipsis (Middle)">
      <div class="p-6">
        <Pagination v-model="page2" :total-pages="10" />
      </div>
    </Variant>

    <Variant title="With Ellipsis (End)">
      <div class="p-6">
        <Pagination v-model="page3" :total-pages="50" :sibling-count="2" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Pagination

The `Pagination` component allows users to navigate between different pages of content. It automatically calculates and displays page numbers, truncating them with ellipses if there are many pages.

## Props
- **modelValue** (`number`): The currently selected page (v-model).
- **totalPages** (`number`): The total number of pages available.
- **siblingCount** (`number`, optional): The number of pages to show on either side of the current page. Default is `1`.

## Events
- **update:modelValue**: Emitted when the page changes.
</docs>

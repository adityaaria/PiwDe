<script setup lang="ts">
import { ref } from 'vue'
import SkeletonLoader from './SkeletonLoader.vue'

const variant = ref<'text' | 'avatar' | 'card'>('text')
const animation = ref<'pulse' | 'shimmer'>('pulse')
const lines = ref(4)
</script>

<template>
  <Story title="Feedback/SkeletonLoader">
    <Variant title="Playground">
      <div class="p-6">
        <SkeletonLoader :variant="variant" :animation="animation" :lines="lines" />
      </div>
      <template #controls>
        <HstSelect v-model="variant" title="Variant" :options="['text', 'avatar', 'card']" />
        <HstSelect v-model="animation" title="Animation" :options="['pulse', 'shimmer']" />
        <HstNumber v-model="lines" title="Lines (for text)" :min="1" :step="1" />
      </template>
    </Variant>

    <Variant title="Text (Pulse)">
      <div class="p-6">
        <SkeletonLoader variant="text" :lines="4" animation="pulse" />
      </div>
    </Variant>

    <Variant title="Text (Shimmer)">
      <div class="p-6">
        <SkeletonLoader variant="text" :lines="4" animation="shimmer" />
      </div>
    </Variant>

    <Variant title="Avatar + Text">
      <div class="p-6 flex items-center gap-4">
        <SkeletonLoader variant="avatar" width="w-12" height="h-12" />
        <SkeletonLoader variant="text" :lines="2" />
      </div>
    </Variant>

    <Variant title="Card (Shimmer)">
      <div class="p-6">
        <SkeletonLoader variant="card" animation="shimmer" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# SkeletonLoader

The `SkeletonLoader` is a placeholder that simulates the layout of content while it is loading.

## Props
- **variant** (`'text' | 'avatar' | 'card'`, optional): The shape or structure of the skeleton. Default is `'text'`.
- **animation** (`'pulse' | 'shimmer'`, optional): The type of animation effect to use. Default is `'pulse'`.
- **lines** (`number`, optional): The number of text lines to display when `variant` is `'text'`. Default is `1`.
- **width** (`string`, optional): A custom width utility class or value (e.g., `'w-10'`, `'100px'`).
- **height** (`string`, optional): A custom height utility class or value (e.g., `'h-10'`, `'100px'`).
</docs>

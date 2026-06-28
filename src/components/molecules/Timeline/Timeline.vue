<script setup lang="ts">
import { computed, useSlots } from 'vue'

defineOptions({ name: 'DsTimeline' })

// This component acts as a wrapper for TimelineItems.
// We could do complex logic here to auto-inject `isLast` to the last child,
// but for simplicity in Vue 3 without accessing vnodes deeply, 
// we recommend users pass `is-last` to the last item, or we can just hide the last line via CSS.
</script>

<template>
  <div class="w-full flex flex-col relative timeline-container">
    <slot></slot>
  </div>
</template>

<style>
/* CSS trick to hide the line of the last TimelineItem child */
.timeline-container > *:last-child > div:first-child > div:last-child {
  display: none !important;
}
.timeline-container > *:last-child > div:last-child {
  padding-bottom: 0 !important;
}
</style>

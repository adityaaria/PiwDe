<script setup lang="ts">
import { ref } from 'vue'
import Tooltip from './Tooltip.vue'
import Button from '../../atoms/Button/Button.vue'
import type { Placement } from '@floating-ui/vue'

const content = ref('This is a tooltip')
const placement = ref<Placement>('top')
const delay = ref(50)
const disabled = ref(false)
</script>

<template>
  <Story title="Molecules/Tooltip" :layout="{ type: 'single', iframe: true }">
    <Variant title="Playground">
      <div class="flex items-center justify-center min-h-[400px] w-full p-8">
        <Tooltip
          :content="content"
          :placement="placement"
          :delay="delay"
          :disabled="disabled"
        >
          <template #trigger>
            <Button variant="secondary">Hover Me</Button>
          </template>
        </Tooltip>
      </div>
      <template #controls>
        <HstText v-model="content" title="Content" />
        <HstSelect v-model="placement" title="Placement"
          :options="['top','top-start','top-end','bottom','bottom-start','bottom-end','left','left-start','left-end','right','right-start','right-end']" />
        <HstNumber v-model="delay" title="Delay (ms)" :min="0" :step="50" />
        <HstCheckbox v-model="disabled" title="Disabled" />
      </template>
    </Variant>

    <Variant title="Placements">
      <div class="flex items-center justify-center min-h-[400px] w-full p-8">
        <div class="grid grid-cols-3 gap-12 place-items-center">
          <div></div>
          <Tooltip content="Tooltip on top" placement="top">
            <template #trigger>
              <Button variant="secondary">Top</Button>
            </template>
          </Tooltip>
          <div></div>

          <Tooltip content="Tooltip on left" placement="left">
            <template #trigger>
              <Button variant="secondary">Left</Button>
            </template>
          </Tooltip>
          <div></div>
          <Tooltip content="Tooltip on right" placement="right">
            <template #trigger>
              <Button variant="secondary">Right</Button>
            </template>
          </Tooltip>

          <div></div>
          <Tooltip content="Tooltip on bottom" placement="bottom">
            <template #trigger>
              <Button variant="secondary">Bottom</Button>
            </template>
          </Tooltip>
          <div></div>
        </div>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Tooltip

The `Tooltip` component provides brief contextual information when a user hovers over or focuses an element.

## Props
- **content** (`string`, optional): The text to display inside the tooltip.
- **placement** (`Placement`, optional): Where to position the tooltip relative to the trigger element (e.g., `'top'`, `'bottom'`, `'left'`, `'right'`). Default is `'top'`.
- **delay** (`number`, optional): The delay in milliseconds before the tooltip appears. Default is `50`.
- **disabled** (`boolean`, optional): Disables the tooltip so it doesn't appear on hover/focus. Default is `false`.

## Slots
- **trigger**: The element that triggers the tooltip on hover or focus.
- **default**: Optional custom content inside the tooltip (overrides the `content` prop).
</docs>

<script setup lang="ts">
import { ref } from 'vue'
import ProgressBar from './ProgressBar.vue'

const value = ref(45)
const color = ref<'red' | 'done' | 'accent'>('red')
const slim = ref(false)
</script>

<template>
  <Story title="Molecules/ProgressBar">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <div class="w-full">
          <ProgressBar
            :value="value"
            :color="color"
            :slim="slim"
          />
        </div>
      </div>
      <template #controls>
        <HstNumber v-model="value" title="Value (0-100)" :min="0" :max="100" />
        <HstSelect v-model="color" title="Color"
          :options="['red','done','accent']" />
        <HstCheckbox v-model="slim" title="Slim (3px)" />
      </template>
    </Variant>

    <Variant title="Sizes">
      <div class="flex flex-col gap-6 p-6 bg-white rounded-md">
        <div>
          <p class="mb-2 text-sm text-[var(--color-gray-500)]">Default (6px)</p>
          <ProgressBar :value="60" color="red" />
        </div>
        <div>
          <p class="mb-2 text-sm text-[var(--color-gray-500)]">Slim (3px)</p>
          <ProgressBar :value="60" color="red" slim />
        </div>
      </div>
    </Variant>
    
    <Variant title="Colors">
      <div class="flex flex-col gap-6 p-6 bg-white rounded-md">
        <div>
          <p class="mb-2 text-sm text-[var(--color-gray-500)]">Red (Default/Progress)</p>
          <ProgressBar :value="30" color="red" slim />
        </div>
        <div>
          <p class="mb-2 text-sm text-[var(--color-gray-500)]">Green (Done)</p>
          <ProgressBar :value="100" color="done" slim />
        </div>
        <div>
          <p class="mb-2 text-sm text-[var(--color-gray-500)]">Blue (Info)</p>
          <ProgressBar :value="80" color="accent" slim />
        </div>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# ProgressBar

The `ProgressBar` component visually represents the completion status of a task or process.

## Props
- **value** (`number`, optional): The current progress value. Default is `0`.
- **max** (`number`, optional): The maximum value for the progress bar. Default is `100`.
- **slim** (`boolean`, optional): Reduces the height of the progress bar from 6px to 3px. Default is `false`.
- **color** (`'red' | 'done' | 'accent'`, optional): The color of the progress bar track. Default is `'red'`.
</docs>

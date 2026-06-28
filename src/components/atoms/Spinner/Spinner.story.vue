<script setup lang="ts">
import { ref } from 'vue'
import Spinner from './Spinner.vue'

const variant = ref<'spinner' | 'dots' | 'bar'>('spinner')
const size = ref<'xs' | 'sm' | 'md' | 'lg'>('md')
const color = ref('text-[var(--color-accent)]')
</script>

<template>
  <Story title="Atoms/Spinner" :layout="{ type: 'grid', width: 250 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Spinner :variant="variant" :size="size" :color="color" />
      </div>
      <template #controls>
        <HstSelect v-model="variant" title="Variant" :options="['spinner','dots','bar']" />
        <HstSelect v-model="size" title="Size" :options="['xs','sm','md','lg']" />
        <HstText v-model="color" title="Color Class" />
      </template>
    </Variant>

    <Variant title="Variants">
      <div class="flex flex-col gap-6 p-4 bg-white rounded-md">
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-[var(--color-text-secondary)]">Spinner</span>
          <Spinner variant="spinner" size="md" color="text-[var(--color-accent)]" />
        </div>
        <div class="flex items-center gap-4">
          <span class="w-16 text-sm text-[var(--color-text-secondary)]">Dots</span>
          <Spinner variant="dots" size="md" color="text-[var(--color-accent)]" />
        </div>
        <div class="flex items-center gap-4 w-full">
          <span class="w-16 shrink-0 text-sm text-[var(--color-text-secondary)]">Bar</span>
          <Spinner variant="bar" size="md" color="text-[var(--color-accent)]" />
        </div>
      </div>
    </Variant>

    <Variant title="Sizes">
      <div class="flex items-center gap-6 p-4 bg-white rounded-md text-[var(--color-accent)]">
        <Spinner variant="spinner" size="xs" />
        <Spinner variant="spinner" size="sm" />
        <Spinner variant="spinner" size="md" />
        <Spinner variant="spinner" size="lg" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Spinner

Spinners indicate that a process is currently running and the user should wait.

## When to use

Use a spinner to let users know their action is being processed. 
- Use **Spinner** for most general loading states (e.g., inside buttons or small areas).
- Use **Dots** for text-heavy areas like chat or messaging.
- Use **Bar** at the top of a page or container to indicate background progress.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'spinner' \| 'dots' \| 'bar'` | `'spinner'` | The visual style of the loading indicator. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg'` | `'md'` | The size of the spinner. |
| `color` | `string` | `undefined` | A Tailwind CSS class (e.g., `text-blue-500`) to set the color. Defaults to `currentColor`. |
</docs>

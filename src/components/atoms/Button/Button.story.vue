<script setup lang="ts">
import { ref } from 'vue'
import Button from './Button.vue'

const variant = ref<'primary' | 'secondary' | 'ghost' | 'danger' | 'link'>('primary')
const size = ref<'sm' | 'md' | 'lg'>('md')
const loading = ref(false)
const disabled = ref(false)
const label = ref('Button Label')
</script>

<template>
  <Story title="Atoms/Button" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Button
          :variant="variant"
          :size="size"
          :loading="loading"
          :disabled="disabled"
        >
          {{ label }}
        </Button>
      </div>
      <template #controls>
        <HstText v-model="label" title="Label" />
        <HstSelect v-model="variant" title="Variant" :options="['primary','secondary','ghost','danger','link']" />
        <HstSelect v-model="size" title="Size" :options="['sm','md','lg']" />
        <HstCheckbox v-model="loading" title="Loading" />
        <HstCheckbox v-model="disabled" title="Disabled" />
      </template>
    </Variant>
    <Variant title="Variants (Colors)">
      <div class="flex flex-wrap gap-3 p-4 bg-white rounded-md">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="link">Link</Button>
      </div>
    </Variant>
    <Variant title="Sizes">
      <div class="flex flex-wrap items-center gap-3 p-4 bg-white rounded-md">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
    </Variant>
    <Variant title="States">
      <div class="flex flex-wrap gap-3 p-4 bg-white rounded-md">
        <Button>Normal</Button>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Button

Buttons allow users to take actions, make choices, and navigate with a single tap.

## When to use

- **Primary**: Used for the most important action on a page or in a view.
- **Secondary**: Used for secondary actions, such as "Cancel" or "Go back".
- **Ghost**: Used for less prominent actions, often within a layout or alongside a primary button.
- **Danger**: Used for destructive actions, like deleting an item or closing an account.
- **Link**: Used when you want a button to look like a link, but act like a button.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger' \| 'link'` | `'primary'` | The visual variant of the button. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of the button. |
| `disabled` | `boolean` | `false` | Whether the button is disabled. |
| `loading` | `boolean` | `false` | Whether the button is in a loading state. |
| `icon` | `Component` | `undefined` | An optional icon component to render. |
| `iconPosition` | `'left' \| 'right'` | `'left'` | The position of the icon relative to the text. |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | The native button type. |
</docs>

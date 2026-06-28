<script setup lang="ts">
import { ref } from 'vue'
import Toggle from './Toggle.vue'
import FormGroup from '../../molecules/FormGroup/FormGroup.vue'

const isEnabled = ref(false)
const size = ref<'sm' | 'md' | 'lg'>('md')
const disabled = ref(false)
</script>

<template>
  <Story title="Atoms/Toggle" :layout="{ type: 'grid', width: 300 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <div class="flex items-center gap-3">
          <Toggle v-model="isEnabled" :size="size" :disabled="disabled" />
          <span class="text-sm font-medium">{{ isEnabled ? 'On' : 'Off' }}</span>
        </div>
      </div>
      <template #controls>
        <HstCheckbox v-model="isEnabled" title="Value" />
        <HstSelect v-model="size" title="Size" :options="['sm','md','lg']" />
        <HstCheckbox v-model="disabled" title="Disabled" />
      </template>
    </Variant>

    <Variant title="Sizes">
      <div class="p-6 flex flex-col gap-6 bg-white rounded-md">
        <div class="flex items-center justify-between w-full max-w-[200px]">
          <span class="text-sm">Small</span>
          <Toggle size="sm" :model-value="true" />
        </div>
        <div class="flex items-center justify-between w-full max-w-[200px]">
          <span class="text-sm">Medium</span>
          <Toggle size="md" :model-value="true" />
        </div>
        <div class="flex items-center justify-between w-full max-w-[200px]">
          <span class="text-sm">Large</span>
          <Toggle size="lg" :model-value="true" />
        </div>
      </div>
    </Variant>

    <Variant title="States">
      <div class="p-6 flex flex-col gap-6 bg-white rounded-md">
        <div class="flex items-center justify-between w-full max-w-[200px]">
          <span class="text-sm">Disabled Off</span>
          <Toggle disabled />
        </div>
        <div class="flex items-center justify-between w-full max-w-[200px]">
          <span class="text-sm">Disabled On</span>
          <Toggle disabled :model-value="true" />
        </div>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Toggle

Toggles are used to switch between two states, usually representing on and off.

## When to use

Use a toggle for settings that have an immediate effect when changed. For forms where the user must click a "Submit" or "Save" button to apply changes, consider using Checkboxes instead.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `boolean` | `false` | Whether the toggle is currently turned on. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of the toggle. |
| `disabled` | `boolean` | `false` | Whether the toggle is disabled and cannot be interacted with. |
</docs>

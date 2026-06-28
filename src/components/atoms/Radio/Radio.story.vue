<script setup lang="ts">
import { ref } from 'vue'
import Radio from './Radio.vue'

const selected = ref('option1')
const disabled = ref(false)
const label = ref('Interactive Radio')
const playgroundSelected = ref('playground')
</script>

<template>
  <Story title="Atoms/Radio" :layout="{ type: 'grid', width: 300 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Radio v-model="playgroundSelected" value="playground" :disabled="disabled" :label="label" />
      </div>
      <template #controls>
        <HstText v-model="label" title="Label" />
        <HstCheckbox v-model="disabled" title="Disabled" />
      </template>
    </Variant>

    <Variant title="Group">
      <div class="p-6 flex flex-col gap-4 bg-white rounded-md">
        <div class="text-sm text-[var(--color-text-secondary)] mb-2">Selected: {{ selected }}</div>
        <Radio v-model="selected" value="option1" label="Option 1" />
        <Radio v-model="selected" value="option2" label="Option 2" />
        <Radio v-model="selected" value="option3" label="Option 3" disabled />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Radio

Radios allow users to select one option from a set.

## When to use

Use radio buttons when the user needs to see all available options. If there are more than 5 options, consider using a Select dropdown instead to save space.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `any` | `undefined` | The currently selected value of the radio group. |
| `value` | `any` | **Required** | The value of the specific radio button. |
| `label` | `string` | `undefined` | The label text. |
| `disabled` | `boolean` | `false` | Whether the radio button is disabled. |
</docs>

<script setup lang="ts">
import { ref } from 'vue'
import Checkbox from './Checkbox.vue'

const checked = ref(true)
const disabled = ref(false)
const indeterminate = ref(false)
const label = ref('Interactive Checkbox')
const multiOptions = ref(['apple'])
</script>

<template>
  <Story title="Atoms/Checkbox" :layout="{ type: 'grid', width: 300 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Checkbox v-model="checked" :indeterminate="indeterminate" :disabled="disabled" :label="label" />
      </div>
      <template #controls>
        <HstText v-model="label" title="Label" />
        <HstCheckbox v-model="checked" title="Checked" />
        <HstCheckbox v-model="indeterminate" title="Indeterminate" />
        <HstCheckbox v-model="disabled" title="Disabled" />
      </template>
    </Variant>

    <Variant title="States">
      <div class="p-6 flex flex-col gap-4 bg-white rounded-md">
        <Checkbox :model-value="false" label="Unchecked" />
        <Checkbox :model-value="true" label="Checked" />
        <Checkbox indeterminate label="Indeterminate" />
        <Checkbox disabled label="Disabled Unchecked" />
        <Checkbox disabled :model-value="true" label="Disabled Checked" />
      </div>
    </Variant>

    <Variant title="Multi-select">
      <div class="p-6 flex flex-col gap-4 bg-white rounded-md">
        <div class="text-sm text-[var(--color-text-secondary)] mb-2">Selected: {{ multiOptions }}</div>
        <Checkbox v-model="multiOptions" value="apple" label="Apple" />
        <Checkbox v-model="multiOptions" value="banana" label="Banana" />
        <Checkbox v-model="multiOptions" value="cherry" label="Cherry" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Checkbox

Checkboxes allow users to select one or more items from a set.

## When to use

Use checkboxes when looking for yes/no answers, or to let users select multiple options from a list. For single option selection, use Radio instead.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `boolean \| any[]` | `false` | The checked state or array of selected values. |
| `value` | `any` | `undefined` | The value of the checkbox (used when `modelValue` is an array). |
| `label` | `string` | `undefined` | The label text. |
| `indeterminate` | `boolean` | `false` | Visual state indicating partial selection. |
| `disabled` | `boolean` | `false` | Whether the checkbox is disabled. |
</docs>

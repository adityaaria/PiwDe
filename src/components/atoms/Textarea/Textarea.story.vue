<script setup lang="ts">
import { ref } from 'vue'
import Textarea from './Textarea.vue'

const text = ref('')
const placeholder = ref('Type your message here...')
const autoResize = ref(false)
const disabled = ref(false)
const error = ref(false)

const autoText = ref('This textarea will automatically grow in height as you type more lines of text into it. Try adding some newlines!')
</script>

<template>
  <Story title="Atoms/Textarea" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Textarea v-model="text" :placeholder="placeholder" :auto-resize="autoResize" :disabled="disabled" :error="error" />
      </div>
      <template #controls>
        <HstText v-model="text" title="Value" />
        <HstText v-model="placeholder" title="Placeholder" />
        <HstCheckbox v-model="autoResize" title="Auto Resize" />
        <HstCheckbox v-model="disabled" title="Disabled" />
        <HstCheckbox v-model="error" title="Error" />
      </template>
    </Variant>

    <Variant title="Default">
      <div class="p-6 bg-white rounded-md">
        <Textarea placeholder="Type your message here..." />
      </div>
    </Variant>

    <Variant title="Auto Resize">
      <div class="p-6 bg-white rounded-md">
        <Textarea v-model="autoText" auto-resize />
      </div>
    </Variant>

    <Variant title="Error State">
      <div class="p-6 bg-white rounded-md">
        <Textarea modelValue="Invalid input" error />
      </div>
    </Variant>

    <Variant title="Disabled">
      <div class="p-6 bg-white rounded-md">
        <Textarea modelValue="You cannot edit this" disabled />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Textarea

Textareas allow users to enter and edit multi-line text.

## When to use

Use a textarea when you expect the user to write more than a single line of text, such as a message, comment, or description. For single-line inputs, use the Input component instead.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string` | `''` | The value of the textarea. |
| `placeholder` | `string` | `undefined` | The placeholder text. |
| `disabled` | `boolean` | `false` | Whether the textarea is disabled. |
| `error` | `boolean` | `false` | Whether the textarea is in an error state. |
| `autoResize` | `boolean` | `false` | Whether the textarea should automatically grow in height as the user types. |
| `rows` | `number` | `3` | The initial number of rows to display. |
</docs>

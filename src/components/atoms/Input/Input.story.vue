<script setup lang="ts">
import { ref, shallowRef } from 'vue'
import { Search, Mail } from 'lucide-vue-next'
import Input from './Input.vue'

const value = ref('')
const size = ref<'sm' | 'md' | 'lg'>('md')
const placeholder = ref('Enter your email...')
const disabled = ref(false)
const error = ref(false)
const errorMessage = ref('This field is required')

// Use shallowRef for components
const searchIcon = shallowRef(Search)
const mailIcon = shallowRef(Mail)
</script>

<template>
  <Story title="Atoms/Input" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Input
          v-model="value"
          :size="size"
          :placeholder="placeholder"
          :disabled="disabled"
          :error="error"
          :error-message="errorMessage"
        />
      </div>
      <template #controls>
        <HstText v-model="value" title="Value" />
        <HstText v-model="placeholder" title="Placeholder" />
        <HstSelect v-model="size" title="Size" :options="['sm','md','lg']" />
        <HstCheckbox v-model="disabled" title="Disabled" />
        <HstCheckbox v-model="error" title="Error State" />
        <HstText v-if="error" v-model="errorMessage" title="Error Message" />
      </template>
    </Variant>
    
    <Variant title="Sizes">
      <div class="flex flex-col gap-4 p-6 bg-white rounded-md">
        <Input size="sm" placeholder="Small input (32px)" />
        <Input size="md" placeholder="Medium input (36px)" />
        <Input size="lg" placeholder="Large input (40px)" />
      </div>
    </Variant>
    
    <Variant title="With Icons & Text">
      <div class="flex flex-col gap-4 p-6 bg-white rounded-md">
        <Input placeholder="Search..." :prefix-icon="searchIcon" />
        <Input placeholder="Email address" :suffix-icon="mailIcon" />
        <Input placeholder="google.com" prefix-text="https://" />
        <Input placeholder="0.00" suffix-text="USD" />
      </div>
    </Variant>
    
    <Variant title="States">
      <div class="flex flex-col gap-4 p-6 bg-white rounded-md">
        <Input placeholder="Disabled input" disabled />
        <Input placeholder="Error input" error error-message="Invalid email address" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Input

Inputs allow users to enter and edit text.

## When to use

Use the Input component when you need the user to provide short-form text information, like a name, email, or URL.
Use `prefixIcon` or `suffixIcon` to add visual cues (like a search icon). Use `prefixText` or `suffixText` for domain-specific formatting (like `https://` or `USD`).

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | `string \| number` | `''` | The value of the input. |
| `type` | `string` | `'text'` | The native input type. |
| `placeholder` | `string` | `undefined` | The placeholder text. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | The size of the input. |
| `disabled` | `boolean` | `false` | Whether the input is disabled. |
| `error` | `boolean` | `false` | Whether the input is in an error state. |
| `errorMessage` | `string` | `undefined` | The error message to display when `error` is true. |
| `prefixIcon` | `Component` | `undefined` | An optional icon to render on the left side of the input. |
| `suffixIcon` | `Component` | `undefined` | An optional icon to render on the right side of the input. |
| `prefixText` | `string` | `undefined` | Optional text to render on the left side of the input. |
| `suffixText` | `string` | `undefined` | Optional text to render on the right side of the input. |
</docs>

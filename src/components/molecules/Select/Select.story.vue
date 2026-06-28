<script setup lang="ts">
import { ref } from 'vue'
import Select, { type SelectOption } from './Select.vue'
import { Folder, Inbox, Star } from 'lucide-vue-next'

const playgroundValue = ref('proj_1')
const multiple = ref(false)
const searchable = ref(false)
const disabled = ref(false)

const selectedSingle = ref('proj_1')
const selectedMulti = ref(['tag_1', 'tag_3'])

const options1: SelectOption[] = [
  { label: 'Design System', value: 'proj_1', icon: Folder },
  { label: 'Marketing Q3', value: 'proj_2', icon: Star },
  { label: 'Inbox', value: 'proj_3', icon: Inbox },
  { label: 'Archived Project', value: 'proj_4', disabled: true }
]

const optionsGrouped: SelectOption[] = [
  { label: 'Apple', value: 'apple', group: 'Fruits' },
  { label: 'Banana', value: 'banana', group: 'Fruits' },
  { label: 'Carrot', value: 'carrot', group: 'Vegetables' },
  { label: 'Broccoli', value: 'broccoli', group: 'Vegetables' },
]

const tagOptions: SelectOption[] = [
  { label: 'Frontend', value: 'tag_1' },
  { label: 'Backend', value: 'tag_2' },
  { label: 'Design', value: 'tag_3' },
  { label: 'QA', value: 'tag_4' },
]
</script>

<template>
  <Story title="Molecules/Select">
    <Variant title="Playground">
      <div class="p-6 h-[400px]">
        <Select 
          v-model="playgroundValue" 
          :options="options1" 
          placeholder="Select a project" 
          :multiple="multiple"
          :searchable="searchable"
          :disabled="disabled"
        />
        <div class="mt-4 text-sm text-[var(--color-text-secondary)]">Selected: {{ playgroundValue }}</div>
      </div>
      <template #controls>
        <HstCheckbox v-model="multiple" title="Multiple Selection" />
        <HstCheckbox v-model="searchable" title="Searchable" />
        <HstCheckbox v-model="disabled" title="Disabled" />
      </template>
    </Variant>

    <Variant title="Single Select">
      <div class="p-6 h-[400px]">
        <Select v-model="selectedSingle" :options="options1" placeholder="Select a project" />
        <div class="mt-4 text-sm text-[var(--color-text-secondary)]">Selected: {{ selectedSingle }}</div>
      </div>
    </Variant>

    <Variant title="Searchable & Grouped">
      <div class="p-6 h-[400px]">
        <Select :options="optionsGrouped" placeholder="Select food" searchable />
      </div>
    </Variant>

    <Variant title="Multi-select & Searchable">
      <div class="p-6 h-[400px]">
        <Select v-model="selectedMulti" :options="tagOptions" placeholder="Select tags" multiple searchable />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Select

A versatile dropdown selection component supporting single/multi-selection, search, grouping, and custom icons.

## Props
- **modelValue** (`any | any[]`): The selected value(s).
- **options** (`SelectOption[]`): Array of options to display. Supports grouping via the `group` property.
- **placeholder** (`string`, optional): Placeholder text when nothing is selected.
- **multiple** (`boolean`, optional): Enables multiple selection with tags. Default is `false`.
- **searchable** (`boolean`, optional): Shows a search input inside the dropdown. Default is `false`.
- **disabled** (`boolean`, optional): Disables the component. Default is `false`.

## Events
- **update:modelValue**: Emitted when the selection changes.
</docs>

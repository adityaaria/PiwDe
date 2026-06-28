<script setup lang="ts">
import { ref } from 'vue'
import { User, Database, Globe } from 'lucide-vue-next'
import Combobox, { type ComboboxOption } from './Combobox.vue'

const playgroundValue = ref<any>([])
const playgroundMultiple = ref(true)
const playgroundDisabled = ref(false)

const singleValue = ref(null)
const multipleValue = ref([])

const loading = ref(false)
const options = ref<ComboboxOption[]>([])

const dbOptions = [
  { label: 'Syilla Eltania', value: '1', description: 'Product Manager', icon: User },
  { label: 'John Doe', value: '2', description: 'Software Engineer', icon: User },
  { label: 'Jane Smith', value: '3', description: 'Designer', icon: User },
  { label: 'Alice Johnson', value: '4', description: 'QA Tester', icon: User },
  { label: 'Bob Williams', value: '5', description: 'DevOps', icon: Database },
  { label: 'Global Sales', value: '6', description: 'Department', icon: Globe }
]

const handleSearch = (query: string) => {
  loading.value = true
  // Simulate API call
  setTimeout(() => {
    if (!query) {
      options.value = []
    } else {
      const q = query.toLowerCase()
      options.value = dbOptions.filter(o => 
        o.label.toLowerCase().includes(q) || 
        (o.description && o.description.toLowerCase().includes(q))
      )
    }
    loading.value = false
  }, 800) // 800ms fake delay
}
</script>

<template>
  <Story title="Molecules/Combobox" icon="lucide:search">
    <Variant title="Playground">
      <div class="p-4 max-w-sm h-64">
        <Combobox
          v-model="playgroundValue"
          :options="options"
          :loading="loading"
          :multiple="playgroundMultiple"
          :disabled="playgroundDisabled"
          placeholder="Search employees..."
          @search="handleSearch"
        />
        <div class="mt-4 text-xs text-gray-500">
          Selected: {{ playgroundValue }}
        </div>
      </div>
      <template #controls>
        <HstCheckbox v-model="playgroundMultiple" title="Multiple Selection" />
        <HstCheckbox v-model="playgroundDisabled" title="Disabled" />
      </template>
    </Variant>

    <Variant title="Single Selection (Async)">
      <div class="p-4 max-w-sm h-64">
        <Combobox
          v-model="singleValue"
          :options="options"
          :loading="loading"
          placeholder="Search employees..."
          @search="handleSearch"
        />
        <div class="mt-4 text-xs text-gray-500">
          Selected: {{ singleValue || 'none' }}
        </div>
      </div>
    </Variant>

    <Variant title="Multiple Selection (Async)">
      <div class="p-4 max-w-sm h-64">
        <Combobox
          v-model="multipleValue"
          :options="options"
          :loading="loading"
          multiple
          placeholder="Search and add members..."
          @search="handleSearch"
        />
        <div class="mt-4 text-xs text-gray-500">
          Selected: {{ multipleValue }}
        </div>
      </div>
    </Variant>

  </Story>
</template>

<docs lang="md">
# Combobox

An async search-and-select component, supporting single and multiple selections.

## Props
- **modelValue** (`any | any[]`): The selected value or array of values.
- **options** (`ComboboxOption[]`): The array of options matching the current search.
- **placeholder** (`string`): Placeholder text.
- **multiple** (`boolean`): Allows multiple selections.
- **disabled** (`boolean`): Disables the input.
- **loading** (`boolean`): Displays a loading spinner when true.
- **debounceMs** (`number`): Debounce duration for search event in ms.

## Events
- **search**: Emits the current search query after the debounce period. Update `options` prop in response to this event.
</docs>

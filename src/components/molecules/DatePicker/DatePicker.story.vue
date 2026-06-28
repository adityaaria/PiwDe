<script setup lang="ts">
import { ref } from 'vue'
import DatePicker from './DatePicker.vue'
import FormGroup from '../FormGroup/FormGroup.vue'

const playgroundDate = ref<Date | null>(new Date())
const playgroundRange = ref<Date[]>([])
const isRange = ref(false)

const date = ref<Date | null>(new Date())
const dateEmpty = ref<Date | null>(null)
const dateRange = ref<Date[]>([])
</script>

<template>
  <Story title="Molecules/DatePicker">
    <Variant title="Playground">
      <div class="p-6 h-[400px]">
        <FormGroup label="Select Date(s)">
          <DatePicker 
            v-if="!isRange" 
            v-model="playgroundDate" 
          />
          <DatePicker 
            v-else 
            v-model="playgroundRange" 
            range 
            placeholder="Select start and end date" 
          />
        </FormGroup>
        <div class="mt-4 text-sm text-[var(--color-text-secondary)]">
          Selected: 
          <span v-if="!isRange">{{ playgroundDate?.toLocaleDateString() || 'None' }}</span>
          <span v-else>
            {{ playgroundRange && playgroundRange[0] ? playgroundRange[0].toLocaleDateString() : 'None' }} 
            to 
            {{ playgroundRange && playgroundRange[1] ? playgroundRange[1].toLocaleDateString() : 'None' }}
          </span>
        </div>
      </div>
      <template #controls>
        <HstCheckbox v-model="isRange" title="Enable Range Selection" />
      </template>
    </Variant>

    <Variant title="Default">
      <div class="p-6 h-[400px]">
        <FormGroup label="Due Date">
          <DatePicker v-model="date" />
        </FormGroup>
        <div class="mt-4 text-sm text-[var(--color-text-secondary)]">
          Selected: {{ date?.toLocaleDateString() }}
        </div>
      </div>
    </Variant>

    <Variant title="Date Range">
      <div class="p-6 h-[400px]">
        <FormGroup label="Campaign Period">
          <DatePicker v-model="dateRange" range placeholder="Select start and end date" />
        </FormGroup>
        <div class="mt-4 text-sm text-[var(--color-text-secondary)]">
          Selected: {{ dateRange && dateRange[0] ? dateRange[0].toLocaleDateString() : 'None' }} 
          to 
          {{ dateRange && dateRange[1] ? dateRange[1].toLocaleDateString() : 'None' }}
        </div>
      </div>
    </Variant>

    <Variant title="Empty State">
      <div class="p-6 h-[400px]">
        <FormGroup label="Start Date">
          <DatePicker v-model="dateEmpty" placeholder="Pick a start date" />
        </FormGroup>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# DatePicker

A custom date picker component supporting single date and date range selection.

## Props
- **modelValue** (`Date | Date[] | null`): The selected date (if `range` is false) or array of two dates (if `range` is true).
- **range** (`boolean`, optional): Enables date range selection. Default is `false`.
- **placeholder** (`string`, optional): Placeholder text for the input.
- **format** (`string`, optional): The display format for the date. Currently defaults to locale string format but can be extended.
- **disabled** (`boolean`, optional): Disables the input. Default is `false`.

## Events
- **update:modelValue**: Emitted when dates are selected or cleared.
</docs>

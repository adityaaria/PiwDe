<script setup lang="ts">
import FormGroup from './FormGroup.vue'
import Input from '../../atoms/Input/Input.vue'
import { ref } from 'vue'

const label = ref('Email Address')
const required = ref(false)
const hint = ref('We will never share your email with anyone else.')
const error = ref('')
const inputValue = ref('')
</script>

<template>
  <Story title="Molecules/FormGroup">
    <Variant title="Playground">
      <div class="p-6 w-full max-w-sm">
        <FormGroup
          :label="label"
          :required="required"
          :hint="hint"
          :error="error"
        >
          <Input v-model="inputValue" placeholder="Enter value..." :error="!!error" />
        </FormGroup>
      </div>
      <template #controls>
        <HstText v-model="label" title="Label" />
        <HstCheckbox v-model="required" title="Required" />
        <HstText v-model="hint" title="Hint Text" />
        <HstText v-model="error" title="Error Text" />
      </template>
    </Variant>

    <Variant title="Default">
      <div class="p-6 w-full max-w-sm">
        <FormGroup label="Email Address">
          <Input placeholder="name@example.com" />
        </FormGroup>
      </div>
    </Variant>

    <Variant title="Required & Hint">
      <div class="p-6 w-full max-w-sm">
        <FormGroup
          label="Username"
          required
          hint="Only lowercase letters and numbers."
        >
          <Input placeholder="johndoe" />
        </FormGroup>
      </div>
    </Variant>

    <Variant title="Error State">
      <div class="p-6 w-full max-w-sm">
        <FormGroup
          label="Password"
          required
          error="Password must be at least 8 characters long."
        >
          <Input modelValue="short" type="password" error />
        </FormGroup>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# FormGroup

The `FormGroup` component is a wrapper for form inputs that provides a consistent layout for labels, hints, error messages, and required indicators.

## Props
- **label** (`string`, optional): The text label for the form field.
- **required** (`boolean`, optional): Indicates if the field is required. Displays a red asterisk if true. Default is `false`.
- **hint** (`string`, optional): Helper text displayed below the input.
- **error** (`string`, optional): Error message displayed below the input. If provided, it overrides the hint.

## Slots
- **default**: The form input element to wrap (e.g., `Input`, `Select`, `Checkbox`).
</docs>

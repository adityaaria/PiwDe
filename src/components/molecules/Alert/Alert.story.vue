<script setup lang="ts">
import { ref } from 'vue'
import Alert from './Alert.vue'

const title = ref('Interactive Alert Title')
const description = ref('This is the description of the alert. It provides more context about the title.')
const variant = ref<'info' | 'success' | 'warning' | 'error'>('info')
const dismissible = ref(true)
const showDescription = ref(true)
</script>

<template>
  <Story title="Molecules/Alert">
    <Variant title="Playground">
      <div class="p-6">
        <Alert
          :variant="variant"
          :title="title"
          :description="showDescription ? description : undefined"
          :dismissible="dismissible"
        />
      </div>
      <template #controls>
        <HstText v-model="title" title="Title" />
        <HstText v-model="description" title="Description" />
        <HstSelect v-model="variant" title="Variant" :options="['info', 'success', 'warning', 'error']" />
        <HstCheckbox v-model="dismissible" title="Dismissible" />
        <HstCheckbox v-model="showDescription" title="Show Description" />
      </template>
    </Variant>

    <Variant title="All Variants">
      <div class="p-6 space-y-4">
        <Alert
          variant="info"
          title="New feature available"
          description="We just released a new dashboard layout. Check it out!"
          dismissible
        />
        <Alert
          variant="success"
          title="Successfully saved"
          description="Your profile has been updated."
        />
        <Alert
          variant="warning"
          title="Storage almost full"
          description="You have used 90% of your storage space."
        />
        <Alert
          variant="error"
          title="Failed to save"
          description="There was an error saving your profile. Please try again."
        />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Alert

The `Alert` component is used to display important messages, warnings, or errors to the user. It can be dismissed if configured to do so.

## Props
- **variant** (`'info' | 'success' | 'warning' | 'error'`): The visual style of the alert. Default is `'info'`.
- **title** (`string`): The main title text of the alert.
- **description** (`string`, optional): Additional details for the alert message.
- **dismissible** (`boolean`, optional): Whether to show a close button. Default is `false`.

## Events
- **click:close**: Fired when the dismiss button is clicked.
</docs>

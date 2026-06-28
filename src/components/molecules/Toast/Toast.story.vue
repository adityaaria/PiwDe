<script setup lang="ts">
import { ref } from 'vue'
import { useToast } from '../../../composables/useToast'
import ToastContainer from './ToastContainer.vue'
import Button from '../../atoms/Button/Button.vue'

const { show, success, error, warning, info } = useToast()

const customTitle = ref('Custom Toast')
const customDesc = ref('This is a custom toast message.')
const customType = ref<'success' | 'error' | 'warning' | 'info'>('info')
const customDuration = ref(3000)
const customDismissible = ref(true)

const triggerCustom = () => {
  show({
    title: customTitle.value,
    description: customDesc.value,
    type: customType.value,
    duration: customDuration.value,
    dismissible: customDismissible.value
  })
}

const triggerSuccess = () => {
  success('Data saved successfully', 'Your profile has been updated.')
}

const triggerError = () => {
  error('Something went wrong', 'Please try again later.')
}

const triggerWarning = () => {
  warning('Storage almost full', 'You have used 90% of your storage space.')
}

const triggerInfo = () => {
  info('New feature available', 'Check out the new dashboard layout.')
}

const triggerPersistent = () => {
  show({
    title: 'Uploading file...',
    description: 'Please wait while we process your file.',
    type: 'info',
    duration: 0,
    dismissible: false
  })
}
</script>

<template>
  <Story title="Molecules/Toast" :layout="{ type: 'single', iframe: true }">
    <Variant title="Playground">
      <div class="p-8">
        <Button variant="primary" @click="triggerCustom">Trigger Custom Toast</Button>
      </div>
      <template #controls>
        <HstText v-model="customTitle" title="Title" />
        <HstText v-model="customDesc" title="Description" />
        <HstSelect v-model="customType" title="Type" :options="['success', 'error', 'warning', 'info']" />
        <HstNumber v-model="customDuration" title="Duration (ms, 0 to disable)" :step="1000" />
        <HstCheckbox v-model="customDismissible" title="Dismissible" />
      </template>
      <ToastContainer />
    </Variant>

    <Variant title="Interactive">
      <div class="p-8 space-y-4">
        <h2 class="text-lg font-medium text-[var(--color-text-primary)]">Trigger Toasts</h2>
        <div class="flex flex-wrap gap-4">
          <Button variant="primary" @click="triggerSuccess">Success Toast</Button>
          <Button variant="danger" @click="triggerError">Error Toast</Button>
          <Button variant="secondary" @click="triggerWarning">Warning Toast</Button>
          <Button variant="ghost" @click="triggerInfo">Info Toast</Button>
        </div>
        <div class="pt-4 border-t border-[var(--color-border)]">
          <Button variant="secondary" @click="triggerPersistent">Persistent Toast (No Auto-close)</Button>
        </div>
      </div>
      <ToastContainer />
    </Variant>
  </Story>
</template>

<docs lang="md">
# Toast

The `Toast` system provides brief, non-interruptive notifications. It is powered by the `useToast` composable and rendered via a `ToastContainer`.

## Usage
To use toasts in your app, place `<ToastContainer />` at the root of your application, and call methods from `useToast()`.

```ts
const { success, error, info, warning, show } = useToast()

success('Title', 'Description')
```
</docs>

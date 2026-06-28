<script setup lang="ts">
import { reactive, ref } from 'vue'
import { User, AlertTriangle } from 'lucide-vue-next'
import Modal from './Modal.vue'
import Button from '../../atoms/Button/Button.vue'
import { logEvent } from 'histoire/client'

const isPlaygroundOpen = ref(false)
const isSizesOpen = ref(false)
const sizesSize = ref<'sm' | 'md' | 'lg' | 'xl' | 'full'>('md')

const state = reactive({
  size: 'md' as 'sm' | 'md' | 'lg' | 'xl' | 'full',
  title: 'Edit Profile',
  persistent: false,
})

const icons = { User, AlertTriangle, None: undefined }
const selectedIcon = ref<'User' | 'AlertTriangle' | 'None'>('User')
</script>

<template>
  <Story title="Organisms/Modal" :layout="{ type: 'single', iframe: true }">
    <Variant title="Playground">
      <div class="p-8 space-y-4">
        <h2 class="text-lg font-medium">Trigger Modal</h2>
        <Button variant="primary" @click="isPlaygroundOpen = true">Open Modal</Button>
      </div>

      <Modal
        v-model="isPlaygroundOpen"
        :size="state.size"
        :title="state.title"
        :icon="icons[selectedIcon]"
        :persistent="state.persistent"
        @update:modelValue="logEvent('update:modelValue', $event)"
      >
        <div class="space-y-4 text-sm text-[var(--color-text-secondary)]">
          <p>
            This is a playground modal. Adjust the controls to see how it reacts.
          </p>
          <div class="h-32 bg-[var(--color-surface-nav-hover)] rounded flex items-center justify-center border border-dashed border-[var(--color-border-strong)]">
            Content simulation
          </div>
          <p v-for="i in 3" :key="i">
            Additional text to demonstrate content area spacing.
          </p>
        </div>
        <template #footer>
          <Button variant="secondary" @click="isPlaygroundOpen = false">Cancel</Button>
          <Button variant="primary" @click="isPlaygroundOpen = false">Save Changes</Button>
        </template>
      </Modal>

      <template #controls>
        <HstSelect v-model="state.size" title="Size" :options="['sm', 'md', 'lg', 'xl', 'full']" />
        <HstText v-model="state.title" title="Title" />
        <HstCheckbox v-model="state.persistent" title="Persistent" />
        <HstSelect v-model="selectedIcon" title="Icon" :options="['User', 'AlertTriangle', 'None']" />
      </template>
    </Variant>

    <Variant title="Different Sizes">
      <div class="p-8 flex gap-4 flex-wrap">
        <Button variant="secondary" @click="() => { sizesSize = 'sm'; isSizesOpen = true }">Small</Button>
        <Button variant="secondary" @click="() => { sizesSize = 'lg'; isSizesOpen = true }">Large</Button>
        <Button variant="secondary" @click="() => { sizesSize = 'full'; isSizesOpen = true }">Full Screen</Button>
      </div>

      <Modal
        v-model="isSizesOpen"
        :size="sizesSize"
        title="Size Demonstration"
      >
        <div class="space-y-4 text-sm text-[var(--color-text-secondary)]">
          <p>This modal is currently using the <strong>{{ sizesSize }}</strong> size constraint.</p>
        </div>
        <template #footer>
          <Button variant="secondary" @click="isSizesOpen = false">Close</Button>
        </template>
      </Modal>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Modal

A flexible dialog component for displaying content over the main view.

## Features
- Multiple sizes (sm, md, lg, xl, full)
- Optional icon in header
- Smooth enter/leave transitions
- Click outside to close (configurable via `persistent`)
- Escape key support
- Scrollable content area
- Fixed footer for actions

## Key Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `modelValue` | `boolean` | `false` | Controls visibility. (v-model) |
| `title` | `string` | Required | Modal header title. |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl' \| 'full'` | `'md'` | Width constraint of the modal. |
| `icon` | `Component` | `undefined` | Lucide icon to display next to title. |
| `persistent` | `boolean` | `false` | Disables closing when clicking outside or pressing Escape. |
</docs>

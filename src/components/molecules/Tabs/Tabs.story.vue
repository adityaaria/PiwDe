<script setup lang="ts">
import { ref } from 'vue'
import Tabs, { type TabItem } from './Tabs.vue'
import { Folder, Users, Settings } from 'lucide-vue-next'

const activeTab = ref('tab1')
const variant = ref<'underline' | 'pill'>('underline')

const activeTab1 = ref('tab1')
const activeTab2 = ref('tab1')

const items: TabItem[] = [
  { key: 'tab1', label: 'Projects', icon: Folder, badge: 12 },
  { key: 'tab2', label: 'Members', icon: Users },
  { key: 'tab3', label: 'Settings', icon: Settings },
  { key: 'tab4', label: 'Archived', disabled: true }
]
</script>

<template>
  <Story title="Molecules/Tabs">
    <Variant title="Playground">
      <div class="p-6">
        <Tabs v-model="activeTab" :items="items" :variant="variant">
          <div class="p-4 bg-white border border-[var(--color-border)] rounded-md text-sm mt-4">
            Current Active Tab: <strong>{{ activeTab }}</strong>
          </div>
        </Tabs>
      </div>
      <template #controls>
        <HstSelect v-model="variant" title="Variant" :options="['underline', 'pill']" />
        <HstText v-model="activeTab" title="Active Tab Key" />
      </template>
    </Variant>

    <Variant title="Underline (Default)">
      <div class="p-6">
        <Tabs v-model="activeTab1" :items="items" variant="underline">
          <div class="p-4 bg-white border border-[var(--color-border)] rounded-md text-sm mt-4">
            Content for {{ activeTab1 }}
          </div>
        </Tabs>
      </div>
    </Variant>

    <Variant title="Pill">
      <div class="p-6">
        <Tabs v-model="activeTab2" :items="items" variant="pill">
          <div class="p-4 bg-[var(--color-surface-page)] border border-[var(--color-border)] rounded-md text-sm mt-4">
            Content for {{ activeTab2 }}
          </div>
        </Tabs>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Tabs

The `Tabs` component allows users to navigate between different views within the same context.

## Props
- **modelValue** (`string`): The key of the currently active tab.
- **items** (`TabItem[]`): Array of tab objects. Each object should have a `key`, `label`, and optionally `icon`, `badge`, and `disabled`.
- **variant** (`'underline' | 'pill'`, optional): Visual style of the tabs. Default is `'underline'`.

## Events
- **update:modelValue**: Emitted when a tab is selected.

## Slots
- **default**: Content rendered below the tab list. Typically used for tab panels.
</docs>

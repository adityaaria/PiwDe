<script setup lang="ts">
import { reactive, ref, shallowRef } from 'vue'
import { LayoutDashboard } from 'lucide-vue-next'
import Card from './Card.vue'

const state = reactive({
  variant: 'default' as 'default' | 'elevated' | 'flat',
  hoverable: false,
  title: 'Interactive Card',
})

const icons = { LayoutDashboard, None: undefined }
const selectedIcon = ref<'LayoutDashboard' | 'None'>('None')
</script>

<template>
  <Story title="Organisms/Card" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="p-8 max-w-md w-full mx-auto" :class="state.variant === 'flat' ? 'bg-white' : 'bg-[var(--color-surface-page)]'">
        <Card 
          :variant="state.variant" 
          :hoverable="state.hoverable"
          :title="state.title"
          :icon="icons[selectedIcon]"
        >
          <template #header v-if="!state.title && selectedIcon === 'None'">
            <h3 class="text-lg font-semibold text-[var(--color-text-primary)]">Custom Header Slot</h3>
          </template>
          <p class="text-sm text-[var(--color-text-secondary)]">
            Card body content goes here. You can put anything inside a card. It adapts to the variant chosen.
          </p>
          <template #footer>
            <p class="text-sm text-[var(--color-text-secondary)]">Card footer</p>
          </template>
        </Card>
      </div>
      <template #controls>
        <HstSelect v-model="state.variant" title="Variant" :options="['default', 'elevated', 'flat']" />
        <HstCheckbox v-model="state.hoverable" title="Hoverable" />
        <HstText v-model="state.title" title="Title Prop (Overrides Slot)" />
        <HstSelect v-model="selectedIcon" title="Icon" :options="['LayoutDashboard', 'None']" />
      </template>
    </Variant>

    <Variant title="All Variants">
      <div class="p-8 space-y-6 bg-white border border-dashed border-[var(--color-border)]">
        <div class="grid grid-cols-1 gap-6">
          <Card variant="default">
            <template #header>
              <h3 class="text-lg font-semibold text-[var(--color-text-primary)]">Default Card</h3>
            </template>
            <p class="text-sm text-[var(--color-text-secondary)]">Bordered with white background.</p>
          </Card>

          <Card variant="elevated">
            <template #header>
              <h3 class="text-lg font-semibold text-[var(--color-text-primary)]">Elevated Card</h3>
            </template>
            <p class="text-sm text-[var(--color-text-secondary)]">Shadow with no border.</p>
          </Card>

          <Card variant="flat">
            <template #header>
              <h3 class="text-lg font-semibold text-[var(--color-text-primary)]">Flat Card</h3>
            </template>
            <p class="text-sm text-[var(--color-text-secondary)]">Gray background, no border, no shadow.</p>
          </Card>
        </div>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Card

A flexible container for grouping related content and actions.

## Features
- Multiple visual variants (`default`, `elevated`, `flat`)
- Optional hover effect
- Props for quick header configuration (`title`, `icon`)
- Slots for full customization (`header`, `default`, `footer`)

## Key Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'elevated' \| 'flat'` | `'default'` | Visual style of the card. |
| `hoverable` | `boolean` | `false` | Adds subtle shadow and border color on hover. |
| `title` | `string` | `undefined` | Convenience prop for header title. |
| `icon` | `Component` | `undefined` | Lucide icon to display next to title prop. |
</docs>

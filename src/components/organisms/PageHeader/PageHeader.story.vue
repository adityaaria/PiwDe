<script setup lang="ts">
import { reactive, ref } from 'vue'
import PageHeader from './PageHeader.vue'
import Badge from '../../atoms/Badge/Badge.vue'
import AvatarStack from '../../molecules/AvatarStack/AvatarStack.vue'
import Tag from '../../atoms/Tag/Tag.vue'

const breadcrumbs = [
  { label: 'Projects', href: '#' },
  { label: 'Design System', href: '#' },
  { label: 'Website Redesign' },
]

const tabs = [
  { id: 'board', label: 'Board View' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'calendar', label: 'Calendar' },
]

const state = reactive({
  title: 'Website Redesign 2026',
  activeTabId: 'board',
  showTabs: true,
  showBreadcrumbs: true,
  showMetadata: true
})
</script>

<template>
  <Story title="Organisms/PageHeader" :layout="{ type: 'single', iframe: true }">
    <Variant title="Playground">
      <div class="bg-[var(--color-surface-page)] h-screen w-full">
        <PageHeader
          :breadcrumbs="state.showBreadcrumbs ? breadcrumbs : undefined"
          :title="state.title"
          :tabs="state.showTabs ? tabs : undefined"
          v-model:active-tab-id="state.activeTabId"
        >
          <template #metadata v-if="state.showMetadata">
            <div class="flex items-center gap-4">
              <span class="w-24 text-[13px] text-[var(--color-text-secondary)]">Status</span>
              <Badge variant="progress">In Progress</Badge>
            </div>
            
            <div class="flex items-center gap-4">
              <span class="w-24 text-[13px] text-[var(--color-text-secondary)]">Assignees</span>
              <AvatarStack :users="[{ name: 'A' }, { name: 'B' }, { name: 'C' }]" />
            </div>
            
            <div class="flex items-center gap-4">
              <span class="w-24 text-[13px] text-[var(--color-text-secondary)]">Deadline</span>
              <span class="text-[13px] text-[var(--color-text-primary)]">Oct 24, 2026</span>
            </div>
            
            <div class="flex items-center gap-4">
              <span class="w-24 text-[13px] text-[var(--color-text-secondary)]">Tags</span>
              <div class="flex gap-2">
                <Tag color="progress" label="Design" />
                <Tag color="todo" label="Frontend" />
              </div>
            </div>
          </template>
        </PageHeader>
      </div>

      <template #controls>
        <HstText v-model="state.title" title="Title" />
        <HstCheckbox v-model="state.showBreadcrumbs" title="Show Breadcrumbs" />
        <HstCheckbox v-model="state.showTabs" title="Show Tabs" />
        <HstCheckbox v-model="state.showMetadata" title="Show Metadata" />
        <HstSelect v-model="state.activeTabId" title="Active Tab" :options="['board', 'timeline', 'calendar']" />
      </template>
    </Variant>

    <Variant title="Simple">
      <div class="bg-[var(--color-surface-page)] h-64 w-full">
        <PageHeader title="Settings" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# PageHeader

A standard header for top-level pages, projects, or sections.

## Features
- Breadcrumbs navigation
- Large, bold title
- Expandable metadata section using CSS Grid
- Horizontal scrolling tabs
- Action slots for buttons or controls

## Key Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | Required | Main page title. |
| `breadcrumbs` | `{ label: string, href?: string }[]` | `undefined` | Array of breadcrumb items. |
| `tabs` | `{ id: string, label: string }[]` | `undefined` | Array of tab objects. |
| `activeTabId` | `string` | `undefined` | V-model for active tab. |

## Slots
- `metadata`: For key-value pairs or structured data below the title.
- `actions`: For primary/secondary buttons (usually right-aligned).
</docs>

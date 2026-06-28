<script setup lang="ts">
import { Pencil } from 'lucide-vue-next'
import Breadcrumb, { type BreadcrumbItem } from '../../molecules/Breadcrumb/Breadcrumb.vue'

defineOptions({ name: 'DsPageHeader' })

export interface TabItem {
  id: string
  label: string
}

defineProps<{
  breadcrumbs?: BreadcrumbItem[]
  title: string
  description?: string
  tabs?: TabItem[]
  activeTabId?: string
}>()

const emit = defineEmits<{
  'click:edit': []
  'update:activeTabId': [id: string]
}>()


</script>

<template>
  <div class="bg-[var(--color-surface-base)] px-5 md:px-6 pt-5 pb-1 border-b border-[var(--color-border)] w-full">
    <!-- Breadcrumbs -->
    <div class="mb-3" v-if="breadcrumbs && breadcrumbs.length">
      <Breadcrumb :items="breadcrumbs" />
    </div>

    <!-- Title Row -->
    <div class="flex items-center justify-between gap-3 mb-4">
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-3">
          <h1 class="text-[22px] font-semibold text-[var(--color-text-primary)]">{{ title }}</h1>
          <button
            type="button"
            class="flex items-center justify-center w-7 h-7 rounded-md text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-nav-hover)] hover:text-[var(--color-text-primary)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
            aria-label="Edit title"
            @click="emit('click:edit')"
          >
            <Pencil class="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <p v-if="description" class="text-[14px] text-[var(--color-text-secondary)]">{{ description }}</p>
      </div>

      <!-- Actions Slot -->
      <div v-if="$slots.actions" class="flex items-center gap-3">
        <slot name="actions"></slot>
      </div>
    </div>

    <!-- Metadata Row -->
    <div class="flex flex-col gap-3 mb-5 max-w-2xl">
      <slot name="metadata"></slot>
    </div>

    <!-- Tabs -->
    <div v-if="tabs && tabs.length" class="flex items-center gap-6">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        class="pb-3 text-[14px] font-medium transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-4 rounded-sm"
        :class="activeTabId === tab.id ? 'text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'"
        :aria-current="activeTabId === tab.id ? 'page' : undefined"
        @click="emit('update:activeTabId', tab.id)"
      >
        {{ tab.label }}
        <div
          v-if="activeTabId === tab.id"
          class="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--color-text-primary)] rounded-t-sm"
        ></div>
      </button>
    </div>
  </div>
</template>

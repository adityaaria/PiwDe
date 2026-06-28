<script setup lang="ts">
import { ChevronRight } from 'lucide-vue-next'

defineOptions({ name: 'DsBreadcrumb' })

export interface BreadcrumbItem {
  label: string
  href?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="flex items-center text-[14px]">
    <ol class="flex items-center space-x-1">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="flex items-center"
      >
        <component
          :is="item.href && index !== items.length - 1 ? 'a' : 'span'"
          :href="item.href && index !== items.length - 1 ? item.href : undefined"
          class="transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)] focus-visible:ring-offset-2 rounded-sm"
          :class="[
            index === items.length - 1
              ? 'text-[var(--color-text-primary)] font-medium'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]',
            item.href && index !== items.length - 1 ? 'cursor-pointer' : ''
          ]"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
        >
          {{ item.label }}
        </component>

        <ChevronRight
          v-if="index < items.length - 1"
          class="w-3.5 h-3.5 mx-1 text-[var(--color-gray-300)]"
          aria-hidden="true"
        />
      </li>
    </ol>
  </nav>
</template>

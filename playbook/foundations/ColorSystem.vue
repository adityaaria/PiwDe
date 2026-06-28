<script setup lang="ts">
import { defineComponent } from 'vue'

const colorGroups = [
  {
    name: 'Neutral',
    colors: [
      { name: 'White', variable: '--color-white', hex: '#ffffff' },
      { name: 'Gray 50', variable: '--color-gray-50', hex: '#f9fafb' },
      { name: 'Gray 100', variable: '--color-gray-100', hex: '#f4f4f5' },
      { name: 'Gray 200', variable: '--color-gray-200', hex: '#e5e7eb' },
      { name: 'Gray 300', variable: '--color-gray-300', hex: '#d1d5db' },
      { name: 'Gray 400', variable: '--color-gray-400', hex: '#9ca3af' },
      { name: 'Gray 500', variable: '--color-gray-500', hex: '#6b7280' },
      { name: 'Gray 700', variable: '--color-gray-700', hex: '#374151' },
      { name: 'Gray 900', variable: '--color-gray-900', hex: '#111827' },
    ]
  },
  {
    name: 'Status (Muted)',
    colors: [
      { name: 'Progress Bg', variable: '--color-status-progress-bg', hex: '#fef9c3' },
      { name: 'Progress Text', variable: '--color-status-progress-text', hex: '#a16207' },
      { name: 'Done Bg', variable: '--color-status-done-bg', hex: '#dcfce7' },
      { name: 'Done Text', variable: '--color-status-done-text', hex: '#15803d' },
      { name: 'Blocked Bg', variable: '--color-status-blocked-bg', hex: '#fee2e2' },
      { name: 'Blocked Text', variable: '--color-status-blocked-text', hex: '#b91c1c' },
      { name: 'To Do Bg', variable: '--color-status-todo-bg', hex: '#f1f5f9' },
      { name: 'To Do Text', variable: '--color-status-todo-text', hex: '#475569' },
    ]
  },
  {
    name: 'Accent & Border',
    colors: [
      { name: 'Accent', variable: '--color-accent', hex: '#6366f1' },
      { name: 'Accent Hover', variable: '--color-accent-hover', hex: '#4f46e5' },
      { name: 'Border', variable: '--color-border', hex: '#e5e7eb' },
      { name: 'Border Strong', variable: '--color-border-strong', hex: '#d1d5db' },
      { name: 'Border Focus', variable: '--color-border-focus', hex: '#6366f1' },
    ]
  }
]
</script>

<template>
  <div class="max-w-4xl mx-auto py-12 px-6">
    <h1 class="text-3xl font-semibold mb-4 text-[--color-text-primary]">Color System</h1>
    <p class="text-[--color-text-secondary] mb-12 max-w-2xl text-lg">
      Our color system relies heavily on neutral grays for structure, with muted pastel colors for status indicators, and a single accent color for primary actions.
    </p>

    <div v-for="group in colorGroups" :key="group.name" class="mb-12">
      <h2 class="text-xl font-medium mb-6 text-[--color-text-primary] border-b border-[--color-border] pb-2">{{ group.name }}</h2>
      
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div v-for="color in group.colors" :key="color.name" class="flex flex-col">
          <div
            class="h-20 w-full rounded-lg border border-[--color-border] shadow-sm mb-3"
            :style="{ backgroundColor: `var(${color.variable})` }"
          ></div>
          <span class="text-sm font-medium text-[--color-text-primary]">{{ color.name }}</span>
          <span class="text-xs text-[--color-text-secondary] font-mono mt-1">{{ color.variable }}</span>
          <span class="text-xs text-[--color-text-tertiary] mt-0.5">{{ color.hex }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const elevations = [
  { level: 'Level 0 (Flat)', class: 'shadow-none border border-[var(--color-border)]', description: 'Default state for most cards, inputs, and inline components.' },
  { level: 'Level 1 (Raised)', class: 'shadow-sm border border-[var(--color-border-subtle)]', description: 'Subtle elevation for hovered cards, toggles, or minor popovers.' },
  { level: 'Level 2 (Floating)', class: 'shadow-md border border-[var(--color-border-subtle)]', description: 'Context menus, standard dropdowns, and tooltips.' },
  { level: 'Level 3 (Overlay)', class: 'shadow-lg border border-[var(--color-border-subtle)]', description: 'Drawers, small modals, and complex floating panels.' },
  { level: 'Level 4 (Modal)', class: 'shadow-xl', description: 'Primary modals, dialogs, and critical focused overlays. Often paired with a backdrop blur.' },
]
</script>

<template>
  <Story title="Playbook/Foundations/Elevation" :layout="{ type: 'single', iframe: true }">
    <Variant title="Elevation Scale">
      <div class="p-12 max-w-4xl mx-auto bg-[var(--color-surface-page)] min-h-screen font-sans">
        <h1 class="text-3xl font-bold text-[var(--color-text-primary)] mb-4">Elevation & Depth</h1>
        <p class="text-[var(--color-text-secondary)] mb-12 max-w-2xl text-lg leading-relaxed">
          Elevation creates a sense of depth and hierarchy. We avoid dramatic, heavy shadows in favor of crisp borders and subtle, diffused shadows to maintain a modern, flat aesthetic.
        </p>

        <div class="space-y-12">
          <div
            v-for="elevation in elevations"
            :key="elevation.level"
            class="flex flex-col md:flex-row md:items-center gap-8"
          >
            <div class="w-48 shrink-0">
              <h3 class="font-semibold text-[var(--color-text-primary)]">{{ elevation.level }}</h3>
              <p class="text-sm text-[var(--color-text-tertiary)] mt-1">{{ elevation.description }}</p>
            </div>
            
            <div
              class="w-full md:w-96 h-32 bg-white rounded-lg flex items-center justify-center text-sm text-[var(--color-text-secondary)] font-mono"
              :class="elevation.class"
            >
              {{ elevation.class.split(' ')[0] }}
            </div>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>

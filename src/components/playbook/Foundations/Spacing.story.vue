<script setup lang="ts">
const spacingTokens = [
  { name: '0', value: '0px' },
  { name: '1', value: '4px' },
  { name: '2', value: '8px' },
  { name: '3', value: '12px' },
  { name: '4', value: '16px' },
  { name: '5', value: '20px' },
  { name: '6', value: '24px' },
  { name: '8', value: '32px' },
  { name: '10', value: '40px' },
  { name: '12', value: '48px' },
  { name: '16', value: '64px' }
]
</script>

<template>
  <Story title="Playbook/Foundations/Spacing" :layout="{ type: 'single', iframe: true }">
    <Variant title="Spacing Scale">
      <div class="p-12 max-w-4xl mx-auto bg-white min-h-screen font-sans">
        <h1 class="text-3xl font-bold text-[var(--color-text-primary)] mb-4">Spacing System</h1>
        <p class="text-[var(--color-text-secondary)] mb-12 max-w-2xl text-lg leading-relaxed">
          Our spacing scale is built on a 4px grid. This predictable scale ensures consistent rhythms and visual hierarchy across all components and layouts.
        </p>

        <div class="space-y-6">
          <div
            v-for="token in spacingTokens"
            :key="token.name"
            class="flex items-center gap-6"
          >
            <div class="w-32 shrink-0">
              <div class="text-sm font-medium text-[var(--color-text-primary)]">space-{{ token.name }}</div>
              <div class="text-xs text-[var(--color-text-tertiary)] font-mono">{{ token.value }}</div>
            </div>
            <div class="flex-1 bg-[var(--color-surface-page)] h-8 rounded-r-md flex items-center border border-dashed border-[var(--color-border)]">
              <div
                class="bg-[var(--color-accent)] h-full rounded-sm opacity-80"
                :style="{ width: token.value }"
              ></div>
            </div>
          </div>
        </div>

        <div class="mt-16">
          <h2 class="text-xl font-semibold mb-6">Usage Guidelines</h2>
          <div class="grid grid-cols-2 gap-8 text-sm text-[var(--color-text-secondary)]">
            <div class="space-y-3">
              <h3 class="font-medium text-[var(--color-text-primary)]">Micro (4px - 8px)</h3>
              <p>Used for internal component spacing, like the gap between an icon and text, or inside tight forms.</p>
            </div>
            <div class="space-y-3">
              <h3 class="font-medium text-[var(--color-text-primary)]">Component (12px - 24px)</h3>
              <p>Used for padding within cards, modals, and spacing between related UI elements.</p>
            </div>
            <div class="space-y-3">
              <h3 class="font-medium text-[var(--color-text-primary)]">Layout (32px+)</h3>
              <p>Used for page margins, section spacing, and defining major structural blocks.</p>
            </div>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>

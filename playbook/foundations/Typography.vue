<script setup lang="ts">
const typographicScale = [
  { name: 'Extra Large', size: '24px', class: 'text-[24px]', weight: '600', use: 'Page title' },
  { name: 'Large', size: '20px', class: 'text-[20px]', weight: '500', use: 'Section title' },
  { name: 'Medium', size: '16px', class: 'text-[16px]', weight: '500', use: 'Card title' },
  { name: 'Base', size: '14px', class: 'text-[14px]', weight: '400', use: 'Body text, Labels, Nav items' },
  { name: 'Small', size: '12px', class: 'text-[12px]', weight: '400', use: 'Caption, Meta data, Badges' },
  { name: 'Extra Small', size: '11px', class: 'text-[11px]', weight: '600 (uppercase)', use: 'Section headers in sidebar' },
]
</script>

<template>
  <div class="max-w-4xl mx-auto py-12 px-6">
    <h1 class="text-[24px] font-semibold mb-4 text-[--color-text-primary]">Typography System</h1>
    <p class="text-[14px] text-[--color-text-secondary] mb-12 max-w-2xl leading-relaxed">
      We use <strong>Inter</strong> as our primary and only typeface. It's clean, highly legible, and optimized for data-dense interfaces. Our typographic scale is intentionally constrained to maintain consistency.
    </p>

    <div class="bg-[--color-surface-base] border border-[--color-border] rounded-xl overflow-hidden shadow-sm">
      <table class="w-full text-left border-collapse">
        <thead>
          <tr class="bg-[--color-surface-raised] border-b border-[--color-border]">
            <th class="px-6 py-4 text-[12px] font-medium text-[--color-text-secondary] uppercase tracking-wider">Example</th>
            <th class="px-6 py-4 text-[12px] font-medium text-[--color-text-secondary] uppercase tracking-wider">Size</th>
            <th class="px-6 py-4 text-[12px] font-medium text-[--color-text-secondary] uppercase tracking-wider">Weight</th>
            <th class="px-6 py-4 text-[12px] font-medium text-[--color-text-secondary] uppercase tracking-wider">Common Use</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[--color-border]">
          <tr v-for="type in typographicScale" :key="type.name">
            <td class="px-6 py-6 text-[--color-text-primary] truncate max-w-[300px]">
              <span :class="type.class" :style="{ fontWeight: type.weight.includes('600') ? 600 : (type.weight.includes('500') ? 500 : 400), textTransform: type.weight.includes('uppercase') ? 'uppercase' : 'none' }">
                The quick brown fox
              </span>
            </td>
            <td class="px-6 py-6 text-[13px] font-mono text-[--color-text-secondary]">{{ type.size }}</td>
            <td class="px-6 py-6 text-[13px] text-[--color-text-secondary]">{{ type.weight }}</td>
            <td class="px-6 py-6 text-[13px] text-[--color-text-secondary]">{{ type.use }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

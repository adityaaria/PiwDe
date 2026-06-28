<script setup lang="ts">
import { Home, User, Settings, Check, X, Bell, Search, Plus, MoreVertical, LogOut } from 'lucide-vue-next'

const coreIcons = [
  { name: 'Home', component: Home },
  { name: 'User', component: User },
  { name: 'Settings', component: Settings },
  { name: 'Check', component: Check },
  { name: 'X', component: X },
  { name: 'Bell', component: Bell },
  { name: 'Search', component: Search },
  { name: 'Plus', component: Plus },
  { name: 'MoreVertical', component: MoreVertical },
  { name: 'LogOut', component: LogOut },
]
</script>

<template>
  <Story title="Playbook/Foundations/Iconography" :layout="{ type: 'single', iframe: true }">
    <Variant title="Icon System">
      <div class="p-12 max-w-4xl mx-auto bg-white min-h-screen font-sans">
        <h1 class="text-3xl font-bold text-[var(--color-text-primary)] mb-4">Iconography</h1>
        <p class="text-[var(--color-text-secondary)] mb-12 max-w-2xl text-lg leading-relaxed">
          We use <strong>Lucide Icons</strong> (vue-next) for a clean, consistent, and recognizable icon set. 
          Icons should be stroke-based, usually with a 2px stroke width, and scale cleanly across sizes.
        </p>

        <h2 class="text-xl font-semibold mb-6 text-[var(--color-text-primary)]">Core Icons</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          <div
            v-for="icon in coreIcons"
            :key="icon.name"
            class="flex flex-col items-center justify-center p-6 border border-[var(--color-border)] rounded-lg hover:shadow-sm transition-shadow bg-[var(--color-gray-50)]"
          >
            <component :is="icon.component" class="w-6 h-6 text-[var(--color-gray-700)] mb-3" />
            <span class="text-xs font-mono text-[var(--color-text-secondary)]">{{ icon.name }}</span>
          </div>
        </div>

        <div class="mt-16 border-t border-[var(--color-border)] pt-12">
          <h2 class="text-xl font-semibold mb-6">Sizing Guidelines</h2>
          <div class="space-y-6">
            <div class="flex items-center gap-6">
              <div class="w-24 text-sm font-medium text-[var(--color-text-secondary)]">Small (16px)</div>
              <Settings class="w-4 h-4 text-[var(--color-text-primary)]" />
              <div class="text-sm text-[var(--color-text-tertiary)]">Inside dense tables, tight badges, or inline text.</div>
            </div>
            <div class="flex items-center gap-6">
              <div class="w-24 text-sm font-medium text-[var(--color-text-secondary)]">Medium (20px)</div>
              <Settings class="w-5 h-5 text-[var(--color-text-primary)]" />
              <div class="text-sm text-[var(--color-text-tertiary)]">Standard size for buttons, inputs, and navigation items.</div>
            </div>
            <div class="flex items-center gap-6">
              <div class="w-24 text-sm font-medium text-[var(--color-text-secondary)]">Large (24px)</div>
              <Settings class="w-6 h-6 text-[var(--color-text-primary)]" />
              <div class="text-sm text-[var(--color-text-tertiary)]">Page headers, primary actions, or large empty states.</div>
            </div>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>

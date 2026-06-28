<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from '../src/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
const route = useRoute()
const sidebarOpen = ref(true)
const isLandingPage = computed(() => route.path === '/')

const navItems = [
  {
    title: 'Foundations',
    children: [
      { label: 'Color System', path: '/foundations/colors' },
      { label: 'Typography', path: '/foundations/typography' },
      { label: 'Spacing', path: '/foundations/spacing' },
    ],
  },
]

function isActive(path: string) {
  return route.path === path
}
</script>

<template>
  <div class="min-h-screen bg-[--color-surface-page] text-[--color-text-primary] transition-colors duration-200">
    <!-- Top Bar -->
    <header 
      v-if="!isLandingPage"
      class="sticky top-0 z-50 h-16 bg-[var(--color-surface-raised)]/80 backdrop-blur-lg border-b border-[var(--color-border-default)] flex items-center justify-between px-6 transition-colors duration-300"
    >
      <div class="flex items-center gap-3">
        <button
          v-if="!isLandingPage"
          class="p-2 rounded-[--radius-md] hover:bg-[--color-surface-overlay] transition-colors lg:hidden cursor-pointer"
          @click="sidebarOpen = !sidebarOpen"
          aria-label="Toggle sidebar"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h1 class="text-lg font-bold tracking-tight">
          <span class="text-[--color-primary]">DS</span> Playbook
        </h1>
      </div>
      <button
        class="p-2 rounded-[--radius-md] hover:bg-[--color-surface-overlay] transition-colors cursor-pointer"
        @click="toggleTheme()"
        :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
      >
        <svg v-if="isDark" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" aria-hidden="true">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
        <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" aria-hidden="true">
          <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      </button>
    </header>

    <div class="flex">
      <!-- Sidebar -->
      <aside
        v-if="!isLandingPage"
        :class="[
          'fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 bg-[--color-surface-overlay] border-r border-[--color-border-default] overflow-y-auto transition-transform duration-300 lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full',
        ]"
      >
        <nav class="p-4 space-y-6">
          <div v-for="group in navItems" :key="group.title">
            <h2 class="px-3 mb-2 text-xs font-semibold uppercase tracking-widest text-[--color-text-secondary]">
              {{ group.title }}
            </h2>
            <ul class="space-y-1">
              <li v-for="item in group.children" :key="item.path">
                <router-link
                  :to="item.path"
                  :class="[
                    'block px-3 py-2 text-sm rounded-[var(--radius-md)] transition-all duration-300 ease-[var(--ease-spring)] relative overflow-hidden',
                    isActive(item.path)
                      ? 'bg-[var(--color-primary-subtle)] text-[var(--color-primary)] font-medium translate-x-1 shadow-sm'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-raised)] hover:translate-x-1',
                  ]"
                >
                  {{ item.label }}
                </router-link>
              </li>
            </ul>
          </div>
        </nav>
      </aside>

      <!-- Main Content -->
      <main :class="['flex-1 min-w-0', isLandingPage ? 'p-0' : 'p-8 lg:p-12']">
        <router-view v-slot="{ Component }">
          <transition 
            enter-active-class="transition-all duration-300 ease-[var(--ease-spring)]"
            enter-from-class="opacity-0 translate-y-4"
            enter-to-class="opacity-100 translate-y-0"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100"
            leave-to-class="opacity-0 absolute"
          >
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

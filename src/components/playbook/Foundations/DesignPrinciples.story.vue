<script setup lang="ts">
import { Zap, Layers, Maximize, Eye } from 'lucide-vue-next'
</script>

<template>
  <Story title="Playbook/Foundations/Design Principles" :layout="{ type: 'single', iframe: true }">
    <Variant title="Principles">
      <div class="p-12 max-w-4xl mx-auto bg-white min-h-screen font-sans">
        <h1 class="text-3xl font-bold text-[var(--color-text-primary)] mb-4">Design Principles</h1>
        <p class="text-[var(--color-text-secondary)] mb-12 max-w-2xl text-lg leading-relaxed">
          These principles guide our decisions and ensure that our product feels cohesive, modern, and built for productivity. Inspired by industry leaders like Linear and Notion.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-12">
          <!-- Principle 1 -->
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-lg bg-indigo-50 text-[var(--color-accent)] flex items-center justify-center">
              <Zap class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-semibold text-[var(--color-text-primary)]">Fast & Responsive</h3>
            <p class="text-[var(--color-text-secondary)] leading-relaxed">
              Every interaction should feel instantaneous. We use optimistic UI updates, subtle micro-animations under 200ms, and avoid blocking the user's flow.
            </p>
          </div>

          <!-- Principle 2 -->
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-lg bg-indigo-50 text-[var(--color-accent)] flex items-center justify-center">
              <Layers class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-semibold text-[var(--color-text-primary)]">Muted by Default</h3>
            <p class="text-[var(--color-text-secondary)] leading-relaxed">
              We rely on white space, crisp borders, and subtle grays. Color is used sparingly as an accent to indicate status or primary actions, never to overwhelm the content.
            </p>
          </div>

          <!-- Principle 3 -->
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-lg bg-indigo-50 text-[var(--color-accent)] flex items-center justify-center">
              <Maximize class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-semibold text-[var(--color-text-primary)]">Content Forward</h3>
            <p class="text-[var(--color-text-secondary)] leading-relaxed">
              The interface (chrome) should fade away. We minimize the footprint of sidebars, headers, and navigation so the user's data remains the absolute focus of the screen.
            </p>
          </div>

          <!-- Principle 4 -->
          <div class="space-y-4">
            <div class="w-12 h-12 rounded-lg bg-indigo-50 text-[var(--color-accent)] flex items-center justify-center">
              <Eye class="w-6 h-6" />
            </div>
            <h3 class="text-xl font-semibold text-[var(--color-text-primary)]">Clear Hierarchy</h3>
            <p class="text-[var(--color-text-secondary)] leading-relaxed">
              We establish hierarchy through typography and spacing, not heavy shadows or saturated backgrounds. A rigorous 4px grid ensures rhythm and readability.
            </p>
          </div>
        </div>
      </div>
    </Variant>
  </Story>
</template>

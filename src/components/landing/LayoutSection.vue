<script setup lang="ts">
import { Layers, Maximize2, AlignCenter, PanelLeftClose } from 'lucide-vue-next'

defineOptions({ name: 'LayoutSection' })

const principles = [
  {
    icon: Layers,
    title: 'Zone 2 adalah background',
    desc: 'Bukan komponen, bukan div. Warna abu muncul dari background pada .app dan mengintip di celah padding dan gap antar zone.'
  },
  {
    icon: Maximize2,
    title: '8px di semua sisi',
    desc: 'padding: 8px pada wrapper + gap: 8px antar zone. Zone 1 dan Zone 3 tidak menyentuh tepi window — background abu selalu terlihat.'
  },
  {
    icon: AlignCenter,
    title: 'Icon Rail selalu centered',
    desc: 'align-items: center pada flex column. Padding kiri = padding kanan icon secara otomatis. Tidak perlu margin manual.'
  },
  {
    icon: PanelLeftClose,
    title: 'Collapse tanpa JavaScript',
    desc: 'Panel collapse via width: 0 + overflow: hidden. Zone 3 melebar karena flex: 1. Tidak ada resize listener.'
  },
]
</script>

<template>
  <section id="layout" class="py-24 px-6 md:px-10 max-w-[1200px] mx-auto w-full">
    
    <div class="mb-12">
      <div class="text-[11px] font-bold tracking-[0.15em] uppercase text-[var(--lp-accent)] mb-4">
        Architecture
      </div>
      <h2 class="text-3xl md:text-4xl font-[800] tracking-tight text-[var(--lp-text-1)] mb-4">
        Three-zone layout
      </h2>
      <p class="text-[16px] text-[var(--lp-text-2)] max-w-2xl">
        Shell layout yang bisa di-collapse tanpa JavaScript — murni CSS flexbox.
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      <!-- Code Block -->
      <div class="bg-[var(--lp-card-2)] border border-[var(--lp-border)] rounded-[var(--radius-xl)] p-6 font-mono text-[12px] leading-[1.7] overflow-x-auto shadow-inner">
<pre><code><span class="code-keyword">.app</span> {
  <span class="code-prop">background</span>: <span class="code-val">var(--color-surface-sunken)</span>;
  <span class="code-prop">padding</span>: <span class="code-val">var(--spacing-2)</span>; <span class="code-comment">/* 8px */</span>
  <span class="code-prop">gap</span>: <span class="code-val">var(--spacing-2)</span>; <span class="code-comment">/* 8px */</span>
  <span class="code-prop">display</span>: <span class="code-val">flex</span>;
  <span class="code-prop">height</span>: <span class="code-val">100vh</span>;
}

<span class="code-keyword">.rail</span> {
  <span class="code-prop">width</span>: <span class="code-val">52px</span>;
  <span class="code-prop">border-radius</span>: <span class="code-val">var(--radius-lg)</span>;
  <span class="code-prop">background</span>: <span class="code-val">var(--color-surface-base)</span>;
  <span class="code-prop">display</span>: <span class="code-val">flex</span>;
  <span class="code-prop">flex-direction</span>: <span class="code-val">column</span>;
  <span class="code-prop">align-items</span>: <span class="code-val">center</span>;
  <span class="code-prop">padding</span>: <span class="code-val">var(--spacing-3) 0</span>;
}

<span class="code-keyword">.panel</span> {
  <span class="code-prop">width</span>: <span class="code-val">240px</span>;
  <span class="code-prop">padding</span>: <span class="code-val">var(--spacing-3)</span>;
  <span class="code-comment">/* tidak ada background! */</span>
}

<span class="code-keyword">.content</span> {
  <span class="code-prop">flex</span>: <span class="code-val">1</span>;
  <span class="code-prop">border-radius</span>: <span class="code-val">var(--radius-lg)</span>;
  <span class="code-prop">background</span>: <span class="code-val">var(--color-surface-base)</span>;
}</code></pre>
      </div>

      <!-- Principles 2x2 Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div 
          v-for="p in principles" 
          :key="p.title"
          class="bg-[var(--lp-card)] border border-[var(--lp-border)] rounded-[var(--radius-lg)] p-6 transition-colors hover:bg-[var(--lp-card-2)]"
        >
          <div class="w-9 h-9 bg-[var(--lp-accent-sub)] border border-[rgba(99,102,241,0.3)] rounded-[var(--radius-md)] flex items-center justify-center mb-4 shadow-sm">
            <component :is="p.icon" class="w-[18px] h-[18px] text-[var(--lp-accent)]" />
          </div>
          <h3 class="text-[14px] font-bold text-[var(--lp-text-1)] mb-2">{{ p.title }}</h3>
          <p class="text-[13px] text-[var(--lp-text-2)] leading-relaxed">{{ p.desc }}</p>
        </div>
      </div>

    </div>

  </section>
</template>

<style scoped>
.code-keyword  { color: #c084fc }
.code-prop     { color: #93c5fd }
.code-val      { color: #fde68a }
.code-comment  { color: #4b5563 }
</style>

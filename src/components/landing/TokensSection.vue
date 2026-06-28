<script setup lang="ts">
import { ref } from 'vue'
import { useScrollRevealList } from '../../composables/useScrollReveal'
import { Copy, Check } from 'lucide-vue-next'

defineOptions({ name: 'TokensSection' })

const { containerEl, visibleIndices } = useScrollRevealList(100, 0.1)

const swatches = [
  { bg: 'var(--color-accent)',               label: '--color-accent' },
  { bg: 'var(--color-text-primary)',         label: '--color-text-primary' },
  { bg: 'var(--color-text-secondary)',       label: '--color-text-secondary' },
  { bg: 'var(--color-border-default)',       label: '--color-border-default' },
  { bg: 'var(--color-surface-overlay)',      label: '--color-surface-overlay' },
  { bg: 'var(--color-surface-base)',         label: '--color-surface-base' },
  { bg: 'var(--color-surface-raised)',       label: '--color-surface-raised' },
  { bg: 'var(--color-info)',                 label: '--color-info' },
  { bg: 'var(--color-success)',              label: '--color-success' },
  { bg: 'var(--color-warning)',              label: '--color-warning' },
  { bg: 'var(--color-error)',                label: '--color-error' },
  { bg: 'var(--color-border-strong)',        label: '--color-border-strong' },
]

const typeScale = [
  { meta: 'xl / 900',  size: '28px', weight: 900, tracking: '-0.04em', sample: 'Dashboard' },
  { meta: 'lg / 700',  size: '20px', weight: 700, tracking: '-0.02em', sample: 'Page Title' },
  { meta: 'base / 500',size: '14px', weight: 500, tracking: '0',       sample: 'Section Heading' },
  { meta: 'base / 400',size: '14px', weight: 400, tracking: '0',       sample: 'Body text regular', muted: true },
  { meta: 'xs / 600',  size: '11px', weight: 600, tracking: '0.08em',  sample: 'LABEL UPPERCASE', upper: true, muted: true },
]

const spacings = [4, 8, 12, 16, 20, 24, 32, 40, 48]

const radiuses = [
  { value: '4px',    label: '--radius-sm',    w: 44, h: 44 },
  { value: '6px',    label: '--radius-md',    w: 44, h: 44 },
  { value: '8px',    label: '--radius-lg',    w: 44, h: 44 },
  { value: '12px',   label: '--radius-xl',    w: 44, h: 44 },
  { value: '16px',   label: '--radius-2xl',   w: 44, h: 44 },
  { value: '9999px', label: '--radius-full',  w: 44, h: 24 },
]

const copiedLabel = ref<string | null>(null)

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
  copiedLabel.value = text
  setTimeout(() => {
    if (copiedLabel.value === text) {
      copiedLabel.value = null
    }
  }, 1500)
}
</script>

<template>
  <section id="tokens" class="py-24 px-6 md:px-10 max-w-[1200px] mx-auto w-full">
    
    <div class="mb-12">
      <div class="text-[11px] font-bold tracking-[0.15em] uppercase text-[var(--lp-accent)] mb-4">
        Foundation
      </div>
      <h2 class="text-3xl md:text-4xl font-[800] tracking-tight text-[var(--lp-text-1)] mb-4">
        Token system
      </h2>
      <p class="text-[16px] text-[var(--lp-text-2)] max-w-2xl">
        Semua nilai desain didefinisikan sekali sebagai CSS custom property.
      </p>
    </div>

    <div ref="containerEl" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- CARD 1: Color Semantic -->
      <div 
        class="reveal-item p-6 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)] flex flex-col"
        :class="{ 'visible': visibleIndices.has(0) }"
      >
        <div class="text-[14px] font-bold text-[var(--lp-text-1)] mb-6">Color — Semantic</div>
        
        <div class="grid grid-cols-4 sm:grid-cols-6 gap-3 mt-auto">
          <div 
            v-for="swatch in swatches" 
            :key="swatch.label"
            class="relative group cursor-pointer flex flex-col items-center"
            @click="copyToClipboard(swatch.label)"
          >
            <div 
              class="w-9 h-9 rounded-[var(--radius-md)] border border-[var(--lp-border-mid)] shadow-sm transition-transform duration-150 group-hover:scale-110 flex items-center justify-center"
              :style="{ background: swatch.bg }"
            >
              <Check v-if="copiedLabel === swatch.label" class="w-4 h-4 text-white drop-shadow-md" />
            </div>
            <!-- Tooltip -->
            <div class="absolute bottom-full mb-2 bg-[var(--lp-card-2)] text-[var(--lp-text-1)] text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 border border-[var(--lp-border-mid)]">
              {{ copiedLabel === swatch.label ? 'Copied!' : swatch.label }}
            </div>
          </div>
        </div>
      </div>

      <!-- CARD 2: Typography -->
      <div 
        class="reveal-item p-6 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]"
        :class="{ 'visible': visibleIndices.has(1) }"
      >
        <div class="text-[14px] font-bold text-[var(--lp-text-1)] mb-6">Typography — Inter</div>
        
        <div class="flex flex-col">
          <div 
            v-for="(type, i) in typeScale" 
            :key="i"
            class="flex items-center py-3 border-b border-[var(--lp-border)] last:border-0"
          >
            <div class="w-[80px] shrink-0 text-[11px] text-[var(--lp-text-3)] font-mono">
              {{ type.meta }}
            </div>
            <div 
              class="truncate"
              :style="{ 
                fontSize: type.size, 
                fontWeight: type.weight, 
                letterSpacing: type.tracking 
              }"
              :class="[
                type.muted ? 'text-[var(--lp-text-2)]' : 'text-[var(--lp-text-1)]',
                type.upper ? 'uppercase' : ''
              ]"
            >
              {{ type.sample }}
            </div>
          </div>
        </div>
      </div>

      <!-- CARD 3: Spacing -->
      <div 
        class="reveal-item p-6 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]"
        :class="{ 'visible': visibleIndices.has(2) }"
      >
        <div class="text-[14px] font-bold text-[var(--lp-text-1)] mb-6">Spacing — 4px grid</div>
        
        <div class="flex items-end gap-3 h-[120px] mb-6">
          <div 
            v-for="s in spacings" 
            :key="s"
            class="flex flex-col items-center gap-2 group"
          >
            <div 
              class="w-[20px] bg-[rgba(99,102,241,0.25)] border border-[rgba(99,102,241,0.4)] rounded-[3px] transition-colors group-hover:bg-[rgba(99,102,241,0.5)]"
              :style="{ height: s + 'px' }"
            ></div>
            <div class="text-[10px] text-[var(--lp-text-3)]">{{ s }}</div>
          </div>
        </div>
        
        <div class="font-mono text-[11px] bg-[var(--lp-card-2)] p-3 rounded-[var(--radius-md)] border border-[var(--lp-border-mid)] leading-loose">
          <div><span class="text-[#93c5fd]">--spacing-1</span> : <span class="text-[#fde68a]">4px</span>;</div>
          <div><span class="text-[#93c5fd]">--spacing-2</span> : <span class="text-[#fde68a]">8px</span>;</div>
          <div><span class="text-[#93c5fd]">--spacing-4</span> : <span class="text-[#fde68a]">16px</span>;</div>
          <div><span class="text-[#93c5fd]">--spacing-6</span> : <span class="text-[#fde68a]">24px</span>;</div>
        </div>
      </div>

      <!-- CARD 4: Border Radius -->
      <div 
        class="reveal-item p-6 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]"
        :class="{ 'visible': visibleIndices.has(3) }"
      >
        <div class="text-[14px] font-bold text-[var(--lp-text-1)] mb-6">Border Radius</div>
        
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-4">
          <div 
            v-for="r in radiuses" 
            :key="r.label"
            class="flex flex-col items-center gap-3"
          >
            <div 
              class="bg-[var(--lp-card-2)] border-[1.5px] border-[var(--lp-border-mid)]"
              :style="{ width: r.w + 'px', height: r.h + 'px', borderRadius: r.value }"
            ></div>
            <div class="text-[10px] text-[var(--lp-text-3)] text-center leading-tight">
              {{ r.label }}<br/>{{ r.value }}
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

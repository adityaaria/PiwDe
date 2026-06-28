<script setup lang="ts">
import { Code2, Palette, Package, Eye } from 'lucide-vue-next'

defineOptions({ name: 'PrinciplesSection' })

const principles = [
  {
    icon: Code2,
    title: 'Token, bukan hardcode',
    desc: 'Setiap nilai warna, spacing, radius, dan shadow adalah CSS variable. Tidak ada hex atau angka px yang ditulis langsung di komponen.'
  },
  {
    icon: Palette,
    title: 'Warna sebagai aksen',
    desc: 'Background dominan abu-putih. Warna (indigo, merah, hijau) hanya muncul di badge, button primary, progress fill — tidak pernah di blok besar.'
  },
  {
    icon: Package,
    title: 'Atomic Design pattern',
    desc: 'Atoms → Molecules → Organisms. Setiap level hanya menggunakan komponen dari level di bawahnya. Import satu per satu, tree-shakeable.'
  },
  {
    icon: Eye,
    title: 'Aksesibilitas built-in',
    desc: 'Focus ring, contrast ratio 4.5:1, aria label, focus trap pada modal. WCAG 2.1 AA bukan fitur tambahan — sudah ada dari atom dasar.'
  },
]
</script>

<template>
  <section id="principles" class="py-24 px-6 md:px-10 max-w-[1000px] mx-auto w-full">
    
    <div class="mb-12 text-center">
      <div class="text-[11px] font-bold tracking-[0.15em] uppercase text-[var(--lp-accent)] mb-4">
        Philosophy
      </div>
      <h2 class="text-3xl md:text-4xl font-[800] tracking-tight text-[var(--lp-text-1)] mb-4">
        Prinsip desain
      </h2>
      <p class="text-[16px] text-[var(--lp-text-2)] max-w-2xl mx-auto">
        Aturan yang membuat sistem tetap konsisten lintas komponen dan halaman.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div 
        v-for="p in principles" 
        :key="p.title"
        class="bg-[var(--lp-card)] border border-[var(--lp-border)] rounded-[var(--radius-lg)] p-8 transition-colors hover:bg-[var(--lp-card-2)] shadow-sm hover:shadow-md"
      >
        <div class="w-10 h-10 bg-[var(--lp-accent-sub)] border border-[rgba(99,102,241,0.3)] rounded-[var(--radius-md)] flex items-center justify-center mb-6 shadow-sm">
          <component :is="p.icon" class="w-[20px] h-[20px] text-[var(--lp-accent)]" />
        </div>
        <h3 class="text-[16px] font-bold text-[var(--lp-text-1)] mb-3">{{ p.title }}</h3>
        <p class="text-[14px] text-[var(--lp-text-2)] leading-relaxed">{{ p.desc }}</p>
      </div>
    </div>

  </section>
</template>

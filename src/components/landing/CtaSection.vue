<script setup lang="ts">
import Button from '../atoms/Button/Button.vue'

defineOptions({ name: 'CtaSection' })
</script>

<template>
  <section class="relative text-center py-[100px] px-6 md:px-10 flex flex-col items-center justify-center overflow-hidden border-t border-[var(--lp-border)]">
    <!-- Atmospheric glow -->
    <div class="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
      <div class="w-[500px] h-[500px] bg-[var(--lp-accent)] opacity-[0.08] blur-[100px] rounded-full"></div>
    </div>
    
    <div class="text-[11px] font-bold tracking-[0.15em] uppercase text-[var(--lp-accent)] mb-6">
      Start building
    </div>
    
    <h2 class="text-[clamp(32px,5vw,56px)] font-[900] tracking-[-0.04em] text-[var(--lp-text-1)] leading-[1.1] mb-6">
      Siap digunakan<br />hari ini.
    </h2>
    
    <p class="text-[16px] text-[var(--lp-text-2)] mb-10 max-w-lg">
      Vue 3 · Tailwind v4 · TypeScript · Histoire · Lucide · Atomic Design
    </p>
    
    <div class="flex items-center gap-4">
      <a href="/foundations/colors">
        <Button variant="primary" class="!bg-[var(--lp-accent)] !text-white hover:!bg-indigo-600 !border-transparent shadow-md">
          Buka Playbook →
        </Button>
      </a>
      <a href="/histoire/" target="_blank">
        <Button variant="secondary" size="lg" class="w-full sm:w-auto h-12 px-8 group !bg-transparent !text-[var(--lp-text-1)] !border-[var(--lp-border-mid)] hover:!border-[var(--lp-border-hi)] hover:!bg-[var(--lp-card-2)]">
          Lihat Histoire
        </Button>
      </a>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Button from '../atoms/Button/Button.vue'
import HeroLayoutDemo from './HeroLayoutDemo.vue'

defineOptions({ name: 'HeroSection' })

const isMounted = ref(false)
onMounted(() => {
  setTimeout(() => {
    isMounted.value = true
  }, 50)
})
</script>

<template>
  <section class="relative min-h-screen pt-[120px] pb-[80px] px-6 md:px-10 flex flex-col items-center overflow-hidden">
    <!-- Decorative Grid Background -->
    <div class="absolute inset-0 pointer-events-none -z-10"
         style="
           background-image: linear-gradient(var(--lp-border) 1px, transparent 1px), linear-gradient(90deg, var(--lp-border) 1px, transparent 1px);
           background-size: 48px 48px;
           mask-image: radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%);
           -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 100%);
         "
    ></div>
    
    <!-- Top Glow -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.15),transparent_70%)] pointer-events-none -z-10 blur-xl"></div>

    <div class="flex flex-col items-center text-center w-full z-10 mb-16">
      <!-- Badge Pill -->
      <div 
        class="inline-flex items-center gap-2 px-3 py-[5px] rounded-full font-medium text-[12px] mb-8"
        style="background: var(--lp-accent-sub); border: 1px solid rgba(99,102,241,0.3); color: #a5b4fc;"
        :class="[isMounted ? 'lp-anim-fade-up lp-delay-1' : 'opacity-0']"
      >
        <span class="w-[6px] h-[6px] rounded-full bg-current animate-pulse"></span>
        Vue 3 + Tailwind CSS v4
      </div>

      <!-- Headline -->
      <h1 
        class="font-[900] tracking-[-0.04em] leading-[0.95] mb-6 flex flex-col text-[clamp(48px,7vw,88px)]"
        :class="[isMounted ? 'lp-anim-fade-up lp-delay-2' : 'opacity-0']"
      >
        <span style="color: var(--lp-text-1)">Design system</span>
        <span style="color: var(--lp-text-3)">for dashboard.</span>
      </h1>

      <!-- Subtitle -->
      <p 
        class="text-[17px] max-w-[520px] mx-auto leading-relaxed mb-10"
        style="color: var(--lp-text-2)"
        :class="[isMounted ? 'lp-anim-fade-up lp-delay-3' : 'opacity-0']"
      >
        Komponen, token, dan pola layout yang konsisten untuk membangun aplikasi web dashboard yang cepat dan maintainable.
      </p>

      <!-- Actions -->
      <div 
        class="flex flex-col sm:flex-row items-center justify-center gap-4 w-full"
        :class="[isMounted ? 'lp-anim-fade-up lp-delay-4' : 'opacity-0']"
      >
        <a href="#components">
          <Button variant="primary" class="!bg-[var(--lp-accent)] !text-white hover:!bg-indigo-600 !border-transparent shadow-md w-full sm:w-auto text-[15px] !px-6 !py-2.5">
            Lihat Komponen →
          </Button>
        </a>
        <a href="#layout">
          <Button variant="secondary" class="!bg-transparent !text-[var(--lp-text-1)] !border-[var(--lp-border-hi)] hover:!bg-[var(--lp-card)] w-full sm:w-auto text-[15px] !px-6 !py-2.5">
            Pelajari Layout →
          </Button>
        </a>
      </div>
    </div>

    <!-- Hero Layout Demo -->
    <div class="w-full">
      <HeroLayoutDemo />
    </div>
  </section>
</template>

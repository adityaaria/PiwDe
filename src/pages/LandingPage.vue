<script setup lang="ts">
import { onMounted } from 'vue'
import LandingNav from '../components/landing/LandingNav.vue'
import LandingFooter from '../components/landing/LandingFooter.vue'
import CtaSection from '../components/landing/CtaSection.vue'

import HeroSection from '../components/landing/HeroSection.vue'
import StatsSection from '../components/landing/StatsSection.vue'
import TokensSection from '../components/landing/TokensSection.vue'
import ComponentsSection from '../components/landing/ComponentsSection.vue'
import LayoutSection from '../components/landing/LayoutSection.vue'
import PrinciplesSection from '../components/landing/PrinciplesSection.vue'
</script>

<template>
  <div class="landing-page-root">
    <LandingNav />
    
    <main>
      <HeroSection />
      <StatsSection />
      <TokensSection />
      <ComponentsSection />
      <LayoutSection />
      <PrinciplesSection />
      
      <CtaSection />
    </main>

    <LandingFooter />
  </div>
</template>

<style>
/* CSS Variables required by the prompt */
.landing-page-root {
  --lp-bg:         #0a0a0b;
  --lp-card:       #111113;
  --lp-card-2:     #161618;
  --lp-border:     #1f1f22;
  --lp-border-mid: #2a2a2e;
  --lp-border-hi:  #3f3f46;
  --lp-text-1:     #fafafa;
  --lp-text-2:     #a1a1aa;
  --lp-text-3:     #52525b;
  --lp-accent:     #6366f1;
  --lp-accent-sub: rgba(99,102,241,0.08);

  background-color: var(--lp-bg);
  color: var(--lp-text-1);
  min-height: 100vh;
  font-family: var(--font-sans, 'Inter', sans-serif);
}

/* Light Context for Components Preview */
.comp-preview-light {
  background: var(--color-surface-base, #ffffff);
  border-radius: var(--radius-md, 0.375rem);
  padding: var(--spacing-3, 0.75rem);
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2, 0.5rem);
  align-items: center;
  color: var(--color-text-primary, #0f172a);
}
</style>

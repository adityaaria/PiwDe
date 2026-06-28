<script setup lang="ts">
import { useWindowScroll } from '@vueuse/core'
import Button from '../atoms/Button/Button.vue'

defineOptions({ name: 'LandingNav' })

const { y } = useWindowScroll()
</script>

<template>
  <nav 
    class="fixed top-0 left-0 right-0 z-[100] h-[56px] px-6 md:px-10 flex items-center justify-between transition-all duration-300"
    :class="y > 20 ? 'bg-[rgba(10,10,11,0.85)] backdrop-blur-[12px] border-b border-[var(--lp-border)]' : 'bg-transparent border-b border-transparent'"
  >
    <div class="flex items-center gap-3">
      <div class="w-7 h-7 rounded-[var(--radius-md)] bg-[var(--lp-accent)] flex items-center justify-center text-white font-bold text-xs shadow-[0_0_12px_var(--lp-accent-sub)]">
        DS
      </div>
      <span class="text-[var(--lp-text-1)] font-bold text-sm tracking-wide">PiwDe</span>
    </div>

    <div class="hidden md:flex items-center gap-8">
      <a href="#tokens" class="text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] text-[13px] font-medium transition-colors">Tokens</a>
      <a href="#components" class="text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] text-[13px] font-medium transition-colors">Components</a>
      <a href="#layout" class="text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] text-[13px] font-medium transition-colors">Layout</a>
      <a href="#principles" class="text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] text-[13px] font-medium transition-colors">Principles</a>
    </div>

    <div>
      <a href="#components">
        <Button variant="primary" class="!bg-[var(--lp-accent)] !text-white hover:!bg-indigo-600 !border-transparent shadow-md">Get Started</Button>
      </a>
    </div>
  </nav>
</template>

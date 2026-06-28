<script setup lang="ts">
defineOptions({ name: 'LandingFooter' })
</script>

<template>
  <footer class="border-t border-[var(--lp-border)] py-8 px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-[var(--lp-bg)]">
    <div class="text-[13px] text-[var(--lp-text-3)] text-center md:text-left">
      © 2025 PiwDe Design System. Vue 3 + Tailwind CSS v4 + Atomic Design.
    </div>
    <div class="flex flex-wrap justify-center items-center gap-4 md:gap-6">
      <a href="#tokens" class="text-[12px] text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] transition-colors">Tokens</a>
      <a href="#components" class="text-[12px] text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] transition-colors">Components</a>
      <a href="#layout" class="text-[12px] text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] transition-colors">Layout</a>
      <a href="http://localhost:6006" target="_blank" class="text-[12px] text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] transition-colors">Histoire</a>
      <a href="/foundations/colors" class="text-[12px] text-[var(--lp-text-2)] hover:text-[var(--lp-text-1)] transition-colors">Playbook</a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { useCountUp } from '../../composables/useCountUp'

defineOptions({ name: 'StatsSection' })

const stats = [
  { value: 40, suffix: '+', label: 'Komponen siap pakai' },
  { value: 80, suffix: '+', label: 'Design token terdefinisi' },
  { value: 5, suffix: '', label: 'Composables utility' },
  { value: 100, suffix: '%', label: 'TypeScript coverage' },
]

const count1 = useCountUp(stats[0].value, stats[0].suffix)
const count2 = useCountUp(stats[1].value, stats[1].suffix)
const count3 = useCountUp(stats[2].value, stats[2].suffix)
const count4 = useCountUp(stats[3].value, stats[3].suffix)

const counts = [count1, count2, count3, count4]
</script>

<template>
  <section class="py-16 px-6 md:px-10 max-w-[1200px] mx-auto w-full">
    <div 
      class="bg-[var(--lp-border)] border border-[var(--lp-border)] rounded-[var(--radius-lg)] overflow-hidden grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-[1px]"
    >
      <div 
        v-for="(stat, i) in stats" 
        :key="i"
        class="bg-[var(--lp-card)] p-8 flex flex-col items-center justify-center text-center transition-colors hover:bg-[var(--lp-card-2)]"
        :ref="counts[i].el"
      >
        <div class="text-[36px] font-[800] tracking-[-0.03em] text-[var(--lp-text-1)] mb-1 leading-none">
          {{ counts[i].display }}
        </div>
        <div class="text-[13px] text-[var(--lp-text-3)] font-medium">
          {{ stat.label }}
        </div>
      </div>
    </div>
  </section>
</template>

import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

export function useScrollReveal(threshold = 0.1) {
  const el = ref<HTMLElement | null>(null)
  const isVisible = ref(false)

  useIntersectionObserver(el, ([entry]) => {
    if (entry.isIntersecting) {
      isVisible.value = true
    }
  }, { threshold })

  return { el, isVisible }
}

export function useScrollRevealList(staggerMs = 80, threshold = 0.1) {
  const containerEl = ref<HTMLElement | null>(null)
  const visibleIndices = ref<Set<number>>(new Set())

  useIntersectionObserver(containerEl, ([entry]) => {
    if (!entry.isIntersecting) return
    const items = Array.from(containerEl.value?.children ?? [])
    items.forEach((_, i) => {
      setTimeout(() => {
        visibleIndices.value = new Set([...visibleIndices.value, i])
      }, i * staggerMs)
    })
  }, { threshold })

  return { containerEl, visibleIndices }
}

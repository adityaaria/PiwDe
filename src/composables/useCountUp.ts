import { ref } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'

export function useCountUp(target: number, suffix = '', duration = 800) {
  const el = ref<HTMLElement | null>(null)
  const display = ref('0' + suffix)
  let started = false

  useIntersectionObserver(el, ([entry]) => {
    if (!entry.isIntersecting || started) return
    started = true
    const startTime = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)   // ease-out cubic
      display.value = Math.round(eased * target) + suffix
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.5 })

  return { el, display }
}

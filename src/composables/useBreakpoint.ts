import { useBreakpoints } from '@vueuse/core'
import { computed } from 'vue'

export function useBreakpoint() {
  const breakpoints = useBreakpoints({
    mobile: 0,
    tablet: 768,
    desktop: 1024,
    wide: 1280
  })

  const isMobile = breakpoints.smaller('tablet')
  const isTablet = breakpoints.between('tablet', 'desktop')
  const isDesktop = breakpoints.greaterOrEqual('desktop')

  const current = computed(() => {
    if (breakpoints.greaterOrEqual('wide').value) return 'wide'
    if (isDesktop.value) return 'desktop'
    if (isTablet.value) return 'tablet'
    return 'mobile'
  })

  return {
    isMobile,
    isTablet,
    isDesktop,
    current
  }
}

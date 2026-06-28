import { useDark, useToggle } from '@vueuse/core'

export function useTheme() {
  const isDark = useDark({
    selector: 'html',
    attribute: 'class',
    valueDark: 'dark',
    valueLight: '',
    storageKey: 'ds-theme-v2',
    initialValue: 'dark',
  })

  const toggleTheme = useToggle(isDark)

  return {
    isDark,
    toggleTheme,
    setTheme: (mode: 'light' | 'dark') => {
      isDark.value = mode === 'dark'
    }
  }
}

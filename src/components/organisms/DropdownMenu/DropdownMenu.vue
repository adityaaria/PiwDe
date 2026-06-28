<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { ChevronRight } from 'lucide-vue-next'
import { useFloating, offset, flip, shift, autoUpdate, type Placement } from '@floating-ui/vue'

defineOptions({ name: 'DsDropdownMenu' })

export interface DropdownMenuItem {
  key: string
  label?: string
  icon?: any
  shortcut?: string
  disabled?: boolean
  danger?: boolean
  divider?: boolean
  children?: DropdownMenuItem[]
}

const props = withDefaults(defineProps<{
  items: DropdownMenuItem[]
  placement?: Placement
  isSubmenu?: boolean
}>(), {
  placement: 'bottom-start',
  isSubmenu: false
})

const emit = defineEmits<{
  'select': [key: string]
}>()

const isOpen = ref(false)
const activeSubmenu = ref<string | null>(null)

const triggerRef = ref<HTMLElement | null>(null)
const floatingRef = ref<HTMLElement | null>(null)

const { x, y, strategy } = useFloating(triggerRef, floatingRef, {
  open: isOpen,
  placement: props.placement,
  whileElementsMounted: autoUpdate,
  middleware: [
    offset(props.isSubmenu ? -4 : 4),
    flip(),
    shift({ padding: 8 })
  ]
})

const toggleOpen = () => {
  isOpen.value = !isOpen.value
  if (!isOpen.value) {
    activeSubmenu.value = null
  }
}

const close = () => {
  isOpen.value = false
  activeSubmenu.value = null
}

const focusedIndex = ref(-1)
const navigableItems = computed(() => props.items.filter(i => !i.divider))

import { watch } from 'vue'
watch(isOpen, (newVal) => {
  if (newVal) focusedIndex.value = navigableItems.value.length > 0 ? 0 : -1
  else focusedIndex.value = -1
})

const handleKeyDown = (e: KeyboardEvent) => {
  if (!isOpen.value) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault()
      toggleOpen()
    }
    return
  }

  const itemsCount = navigableItems.value.length
  if (itemsCount === 0) return

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      focusedIndex.value = (focusedIndex.value + 1) % itemsCount
      break
    case 'ArrowUp':
      e.preventDefault()
      focusedIndex.value = (focusedIndex.value - 1 + itemsCount) % itemsCount
      break
    case 'ArrowRight':
      e.preventDefault()
      if (focusedIndex.value >= 0 && navigableItems.value[focusedIndex.value].children) {
        activeSubmenu.value = navigableItems.value[focusedIndex.value].key
      }
      break
    case 'Enter':
      e.preventDefault()
      if (focusedIndex.value >= 0 && focusedIndex.value < itemsCount) {
        const item = navigableItems.value[focusedIndex.value]
        if (!item.children) {
          onSelect(item)
        } else {
          activeSubmenu.value = item.key
        }
      }
      break
  }
}

const onSelect = (item: DropdownMenuItem) => {
  if (item.disabled || item.divider || item.children) return
  emit('select', item.key)
  close()
}

const onChildSelect = (key: string) => {
  emit('select', key)
  close()
}

const handleMouseEnter = (item: DropdownMenuItem) => {
  if (item.children) {
    activeSubmenu.value = item.key
  } else {
    activeSubmenu.value = null
  }
}

const onClickOutside = (e: MouseEvent) => {
  if (props.isSubmenu) return // Let root handle it
  if (isOpen.value && triggerRef.value && floatingRef.value) {
    if (!triggerRef.value.contains(e.target as Node) && !floatingRef.value.contains(e.target as Node)) {
      close()
    }
  }
}

if (!props.isSubmenu) {
  onMounted(() => document.addEventListener('mousedown', onClickOutside))
  onUnmounted(() => document.removeEventListener('mousedown', onClickOutside))
}
</script>

<template>
  <!-- Render trigger and panel differently if it's a submenu -->
  <div v-if="!isSubmenu" class="inline-block relative">
    <div
      ref="triggerRef"
      @click="toggleOpen"
      @keydown="handleKeyDown"
      @keydown.escape.prevent="close"
      tabindex="0"
      class="inline-block cursor-pointer outline-none"
    >
      <slot name="trigger"></slot>
    </div>

    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-1 scale-95 origin-top"
        enter-to-class="opacity-100 translate-y-0 scale-100 origin-top"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0 scale-100 origin-top"
        leave-to-class="opacity-0 -translate-y-1 scale-95 origin-top"
      >
        <div
          v-if="isOpen"
          ref="floatingRef"
          class="z-50 bg-white border border-[var(--color-border)] rounded-md shadow-[--shadow-dropdown] py-1 min-w-[200px]"
          :style="{ position: strategy, top: `${y ?? 0}px`, left: `${x ?? 0}px` }"
        >
          <template v-for="item in items" :key="item.key">
            <!-- Divider -->
            <div v-if="item.divider" class="h-px bg-[var(--color-gray-100)] my-1"></div>
            
            <!-- Submenu Item -->
            <DsDropdownMenu
              v-else-if="item.children"
              is-submenu
              :items="item.children"
              placement="right-start"
              @select="onChildSelect"
            >
              <template #trigger>
                <div
                  class="flex items-center justify-between px-3 py-1.5 text-[13px] transition-colors cursor-pointer"
                  :class="[
                    item.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-surface-nav-hover)] hover:text-[var(--color-text-primary)]',
                    activeSubmenu === item.key ? 'bg-[var(--color-surface-nav-hover)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-secondary)]',
                    item === navigableItems[focusedIndex] ? 'ring-1 ring-inset ring-[var(--color-border-focus)] outline-none bg-[var(--color-surface-nav-hover)]' : ''
                  ]"
                  @mouseenter="handleMouseEnter(item); focusedIndex = navigableItems.indexOf(item)"
                >
                  <div class="flex items-center gap-2">
                    <component v-if="item.icon" :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{{ item.label }}</span>
                  </div>
                  <ChevronRight class="w-4 h-4 text-[var(--color-gray-400)]" />
                </div>
              </template>
            </DsDropdownMenu>

            <!-- Regular Item -->
            <div
              v-else
              class="flex items-center justify-between px-3 py-1.5 text-[13px] transition-colors cursor-pointer"
              :class="[
                item.disabled ? 'opacity-50 cursor-not-allowed text-[var(--color-text-secondary)]' : 
                item.danger ? 'text-red-600 hover:bg-red-50' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-nav-hover)] hover:text-[var(--color-text-primary)]',
                item === navigableItems[focusedIndex] ? 'ring-1 ring-inset ring-[var(--color-border-focus)] outline-none bg-[var(--color-surface-nav-hover)]' : ''
              ]"
              @mouseenter="handleMouseEnter(item); focusedIndex = navigableItems.indexOf(item)"
              @click="onSelect(item)"
            >
              <div class="flex items-center gap-2">
                <component v-if="item.icon" :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{{ item.label }}</span>
              </div>
              <span v-if="item.shortcut" class="text-[11px] text-[var(--color-gray-400)] font-mono tracking-widest">
                {{ item.shortcut }}
              </span>
            </div>
          </template>
        </div>
      </Transition>
    </Teleport>
  </div>

  <!-- Submenu Wrapper (only used internally) -->
  <div v-else class="relative" ref="triggerRef">
    <slot name="trigger"></slot>
    
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-x-1 scale-95 origin-top-left"
        enter-to-class="opacity-100 translate-x-0 scale-100 origin-top-left"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-x-0 scale-100 origin-top-left"
        leave-to-class="opacity-0 -translate-x-1 scale-95 origin-top-left"
      >
        <div
          v-if="isOpen"
          ref="floatingRef"
          class="z-[51] bg-white border border-[var(--color-border)] rounded-md shadow-[--shadow-dropdown] py-1 min-w-[200px]"
          :style="{ position: strategy, top: `${y ?? 0}px`, left: `${x ?? 0}px` }"
          @mouseleave="close"
        >
          <template v-for="item in items" :key="item.key">
            <div v-if="item.divider" class="h-px bg-[var(--color-gray-100)] my-1"></div>
            <div
              v-else
              class="flex items-center justify-between px-3 py-1.5 text-[13px] transition-colors cursor-pointer"
              :class="[
                item.disabled ? 'opacity-50 cursor-not-allowed text-[var(--color-text-secondary)]' : 
                item.danger ? 'text-red-600 hover:bg-red-50' : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-nav-hover)] hover:text-[var(--color-text-primary)]'
              ]"
              @click="onChildSelect(item.key)"
            >
              <div class="flex items-center gap-2">
                <component v-if="item.icon" :is="item.icon" class="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{{ item.label }}</span>
              </div>
              <span v-if="item.shortcut" class="text-[11px] text-[var(--color-gray-400)] font-mono tracking-widest">
                {{ item.shortcut }}
              </span>
            </div>
          </template>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

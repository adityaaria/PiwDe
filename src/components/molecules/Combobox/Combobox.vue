<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { ChevronDown, X, Check, Search } from 'lucide-vue-next'
import { useFloating, offset, flip, shift, size as floatingSize, autoUpdate } from '@floating-ui/vue'
import Tag from '../../atoms/Tag/Tag.vue'

defineOptions({ name: 'DsCombobox' })

export interface ComboboxOption {
  label: string
  value: any
  icon?: any
  disabled?: boolean
  description?: string
}

const props = withDefaults(defineProps<{
  modelValue?: any | any[]
  options: ComboboxOption[]
  placeholder?: string
  multiple?: boolean
  disabled?: boolean
  loading?: boolean
  debounceMs?: number
}>(), {
  modelValue: undefined,
  placeholder: 'Search...',
  multiple: false,
  disabled: false,
  loading: false,
  debounceMs: 300
})

const emit = defineEmits<{
  'update:modelValue': [val: any | any[]]
  'search': [query: string]
}>()

const isOpen = ref(false)
const searchQuery = ref('')
const focusedIndex = ref(-1)

const inputRef = ref<HTMLInputElement | null>(null)
const triggerRef = ref<HTMLElement | null>(null)
const floatingRef = ref<HTMLElement | null>(null)

// Floating UI setup
const { x, y, strategy } = useFloating(triggerRef, floatingRef, {
  open: isOpen,
  placement: 'bottom-start',
  whileElementsMounted: autoUpdate,
  middleware: [
    offset(4),
    flip(),
    shift({ padding: 8 }),
    floatingSize({
      apply({ rects, elements }) {
        Object.assign(elements.floating.style, {
          minWidth: `${rects.reference.width}px`
        })
      }
    })
  ]
})

// Debounced Search
let debounceTimeout: number | null = null
watch(searchQuery, (newVal) => {
  if (debounceTimeout) clearTimeout(debounceTimeout)
  
  // If not open and typing, open it
  if (newVal && !isOpen.value && !props.disabled) {
    isOpen.value = true
  }

  debounceTimeout = window.setTimeout(() => {
    emit('search', newVal)
    // Reset focus when options might change
    focusedIndex.value = props.options.length > 0 ? 0 : -1
  }, props.debounceMs)
})

watch(isOpen, (newVal) => {
  if (newVal) {
    focusedIndex.value = props.options.length > 0 ? 0 : -1
    nextTick(() => inputRef.value?.focus())
  } else {
    // When closing single mode, if query doesn't match selected, we might clear it or set it to selected label
    // For simplicity, we clear query on close in single mode if multiple=false
    if (!props.multiple) {
      searchQuery.value = ''
    }
  }
})

watch(() => props.options, (newOpts) => {
  if (isOpen.value) {
    focusedIndex.value = newOpts.length > 0 ? 0 : -1
  }
}, { deep: true })

const isSelected = (val: any) => {
  if (props.multiple) {
    return Array.isArray(props.modelValue) && props.modelValue.includes(val)
  }
  return props.modelValue === val
}

const getOptionLabel = (val: any) => {
  // Try to find in current options first
  const opt = props.options.find(o => o.value === val)
  return opt ? opt.label : val
}

const selectOption = (opt: ComboboxOption) => {
  if (opt.disabled) return
  
  if (props.multiple) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const idx = current.indexOf(opt.value)
    if (idx > -1) {
      current.splice(idx, 1)
    } else {
      current.push(opt.value)
    }
    emit('update:modelValue', current)
    // Keep open, clear search to let them search another
    searchQuery.value = ''
    inputRef.value?.focus()
  } else {
    emit('update:modelValue', opt.value)
    searchQuery.value = ''
    isOpen.value = false
  }
}

const removeTag = (val: any) => {
  if (!props.multiple || props.disabled) return
  const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
  const idx = current.indexOf(val)
  if (idx > -1) {
    current.splice(idx, 1)
    emit('update:modelValue', current)
  }
}

const removeLastTag = () => {
  if (props.multiple && Array.isArray(props.modelValue) && props.modelValue.length > 0 && !searchQuery.value) {
    const current = [...props.modelValue]
    current.pop()
    emit('update:modelValue', current)
  }
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (props.disabled) return

  if (e.key === 'Backspace' && !searchQuery.value && props.multiple) {
    removeLastTag()
    return
  }

  if (!isOpen.value) {
    if (e.key === 'ArrowDown' || e.key === 'Enter') {
      e.preventDefault()
      isOpen.value = true
    }
    return
  }

  const optionsCount = props.options.length

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      if (optionsCount > 0) {
        focusedIndex.value = (focusedIndex.value + 1) % optionsCount
      }
      break
    case 'ArrowUp':
      e.preventDefault()
      if (optionsCount > 0) {
        focusedIndex.value = (focusedIndex.value - 1 + optionsCount) % optionsCount
      }
      break
    case 'Enter':
      e.preventDefault()
      if (focusedIndex.value >= 0 && focusedIndex.value < optionsCount) {
        selectOption(props.options[focusedIndex.value])
      }
      break
    case 'Escape':
      e.preventDefault()
      isOpen.value = false
      break
  }
}

const clearSelection = () => {
  if (props.disabled) return
  emit('update:modelValue', props.multiple ? [] : undefined)
  searchQuery.value = ''
  if (!isOpen.value) {
    isOpen.value = true
  }
  inputRef.value?.focus()
}

const onClickOutside = (e: MouseEvent) => {
  if (isOpen.value && triggerRef.value && floatingRef.value) {
    if (!triggerRef.value.contains(e.target as Node) && !floatingRef.value.contains(e.target as Node)) {
      isOpen.value = false
    }
  }
}

onMounted(() => document.addEventListener('mousedown', onClickOutside))
onUnmounted(() => document.removeEventListener('mousedown', onClickOutside))
</script>

<template>
  <div class="relative w-full">
    <!-- Trigger / Input Area -->
    <div
      ref="triggerRef"
      class="flex min-h-[36px] w-full items-center bg-white border border-[var(--color-border-strong)] rounded-md px-2 py-1 transition-colors cursor-text focus-within:ring-2 focus-within:ring-offset-0 focus-within:ring-[var(--color-border-focus)]/20 focus-within:border-[var(--color-border-focus)]"
      :class="disabled ? 'opacity-50 cursor-not-allowed bg-[var(--color-surface-page)]' : 'hover:border-[var(--color-gray-400)]'"
      @click="!disabled && inputRef?.focus()"
    >
      <Search class="w-4 h-4 text-[var(--color-gray-400)] shrink-0 mr-1.5" />
      
      <div class="flex flex-wrap items-center gap-1.5 flex-1 overflow-hidden">
        <!-- Multiple Tags -->
        <template v-if="multiple && Array.isArray(modelValue) && modelValue.length">
          <Tag
            v-for="val in modelValue"
            :key="val"
            color="todo"
            :label="getOptionLabel(val)"
            removable
            @click:remove.stop="removeTag(val)"
          />
        </template>
        
        <!-- Single Value Display (only when closed and not searching) -->
        <template v-else-if="!multiple && modelValue !== undefined && modelValue !== '' && !isOpen && !searchQuery">
          <span class="text-[14px] text-[var(--color-text-primary)] truncate flex-1 absolute left-8 pointer-events-none">
            {{ getOptionLabel(modelValue) }}
          </span>
        </template>
        
        <!-- Search Input -->
        <input
          ref="inputRef"
          type="text"
          v-model="searchQuery"
          :placeholder="(!multiple && modelValue !== undefined && modelValue !== '' && !isOpen) ? '' : placeholder"
          class="flex-1 min-w-[50px] bg-transparent outline-none border-none text-[13px] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] py-0.5"
          :disabled="disabled"
          @focus="!disabled && (isOpen = true)"
          @keydown="handleKeyDown"
        />
      </div>

      <!-- Actions -->
      <div class="flex items-center shrink-0 ml-1 gap-1">
        <button
          v-if="modelValue !== undefined && (multiple ? modelValue.length > 0 : modelValue !== '')"
          type="button"
          class="p-0.5 text-[var(--color-gray-400)] hover:text-[var(--color-text-primary)] transition-colors rounded outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          @click.stop="clearSelection"
          aria-label="Clear selection"
          :disabled="disabled"
        >
          <X class="w-3.5 h-3.5" />
        </button>
        
        <div class="w-px h-4 bg-[var(--color-border)] mx-0.5"></div>
        
        <svg v-if="loading" class="animate-spin w-4 h-4 text-[var(--color-primary)] mx-0.5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <button
          v-else
          type="button"
          class="p-0.5 text-[var(--color-gray-400)] hover:text-[var(--color-text-primary)] transition-colors rounded outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-border-focus)]"
          @click.stop="!disabled && (isOpen = !isOpen); inputRef?.focus()"
          tabindex="-1"
          :disabled="disabled"
        >
          <ChevronDown class="w-4 h-4 transition-transform" :class="isOpen ? 'rotate-180' : ''" />
        </button>
      </div>
    </div>

    <!-- Dropdown -->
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
          class="z-50 bg-white border border-[var(--color-border)] rounded-md shadow-[--shadow-dropdown] p-1 overflow-hidden flex flex-col mt-1"
          :style="{ position: strategy, top: `${y ?? 0}px`, left: `${x ?? 0}px` }"
        >
          <!-- Loading State inside Dropdown -->
          <div v-if="loading && options.length === 0" class="px-3 py-4 text-center text-[13px] text-[var(--color-text-tertiary)] flex items-center justify-center gap-2">
            <svg class="animate-spin w-4 h-4 text-[var(--color-primary)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Searching...
          </div>
          
          <!-- Empty State -->
          <div v-else-if="options.length === 0" class="px-3 py-4 text-center text-[13px] text-[var(--color-text-tertiary)]">
            No results found
          </div>

          <!-- Options List -->
          <div v-else class="overflow-y-auto max-h-[300px] py-1">
            <div
              v-for="(opt, idx) in options"
              :key="opt.value"
              class="flex items-center justify-between px-3 py-2 mx-1 rounded-md cursor-pointer transition-colors"
              :class="[
                opt.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-surface-nav-hover)]',
                isSelected(opt.value) && !multiple ? 'bg-[var(--color-surface-nav-active)] text-[var(--color-accent)]' : 'text-[var(--color-text-primary)]',
                idx === focusedIndex ? 'bg-[var(--color-surface-nav-hover)] ring-1 ring-inset ring-[var(--color-border-focus)] outline-none' : ''
              ]"
              @click="selectOption(opt)"
              @mouseenter="focusedIndex = idx"
            >
              <div class="flex items-center gap-3 overflow-hidden flex-1">
                <component v-if="opt.icon" :is="opt.icon" class="w-4 h-4 shrink-0 text-[var(--color-gray-400)]" />
                <div class="flex flex-col min-w-0">
                  <span class="text-[14px] truncate">{{ opt.label }}</span>
                  <span v-if="opt.description" class="text-[11px] text-[var(--color-text-tertiary)] truncate">{{ opt.description }}</span>
                </div>
              </div>
              
              <Check v-if="isSelected(opt.value)" class="w-4 h-4 shrink-0 text-[var(--color-accent)] ml-2" />
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

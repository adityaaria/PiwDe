<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { ChevronDown, Search, X, Check } from 'lucide-vue-next'
import { useFloating, offset, flip, shift, size as floatingSize, autoUpdate } from '@floating-ui/vue'
import Tag from '../../atoms/Tag/Tag.vue'

defineOptions({ name: 'DsSelect' })

export interface SelectOption {
  label: string
  value: any
  icon?: any
  disabled?: boolean
  group?: string
}

const props = withDefaults(defineProps<{
  modelValue?: any | any[]
  options: SelectOption[]
  placeholder?: string
  searchable?: boolean
  multiple?: boolean
  disabled?: boolean
  loading?: boolean
}>(), {
  modelValue: undefined,
  placeholder: 'Select...',
  searchable: false,
  multiple: false,
  disabled: false,
  loading: false
})

const emit = defineEmits<{
  'update:modelValue': [val: any | any[]]
}>()

const isOpen = ref(false)
const searchQuery = ref('')
const searchInputRef = ref<HTMLInputElement | null>(null)

const triggerRef = ref<HTMLElement | null>(null)
const floatingRef = ref<HTMLElement | null>(null)

const { x, y, strategy, update } = useFloating(triggerRef, floatingRef, {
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

const filteredOptions = computed(() => {
  let opts = props.options
  if (props.searchable && searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    opts = opts.filter(o => o.label.toLowerCase().includes(q))
  }
  return opts
})

const groupedOptions = computed(() => {
  const groups = new Map<string, SelectOption[]>()
  groups.set('default', [])
  
  filteredOptions.value.forEach(opt => {
    const g = opt.group || 'default'
    if (!groups.has(g)) groups.set(g, [])
    groups.get(g)!.push(opt)
  })
  
  return groups
})

const hasGroups = computed(() => {
  const g = groupedOptions.value
  return g.size > 1 || (g.size === 1 && !g.has('default'))
})

const isSelected = (val: any) => {
  if (props.multiple) {
    return Array.isArray(props.modelValue) && props.modelValue.includes(val)
  }
  return props.modelValue === val
}

const getOptionLabel = (val: any) => {
  const opt = props.options.find(o => o.value === val)
  return opt ? opt.label : val
}

const focusedIndex = ref(-1)

watch(isOpen, (newVal) => {
  if (newVal) {
    focusedIndex.value = filteredOptions.value.length > 0 ? 0 : -1
  }
})

watch(searchQuery, () => {
  focusedIndex.value = filteredOptions.value.length > 0 ? 0 : -1
})

const toggleOpen = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    searchQuery.value = ''
    if (props.searchable) {
      setTimeout(() => searchInputRef.value?.focus(), 50)
    }
  }
}

const close = () => {
  isOpen.value = false
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (!isOpen.value) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault()
      toggleOpen()
    }
    return
  }

  const optionsCount = filteredOptions.value.length
  if (optionsCount === 0) return

  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      focusedIndex.value = (focusedIndex.value + 1) % optionsCount
      // Ensure the focused item scrolls into view (simplistic)
      break
    case 'ArrowUp':
      e.preventDefault()
      focusedIndex.value = (focusedIndex.value - 1 + optionsCount) % optionsCount
      break
    case 'Enter':
      e.preventDefault()
      if (focusedIndex.value >= 0 && focusedIndex.value < optionsCount) {
        selectOption(filteredOptions.value[focusedIndex.value])
      }
      break
  }
}

const selectOption = (opt: SelectOption) => {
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
  } else {
    emit('update:modelValue', opt.value)
    close()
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

const onClickOutside = (e: MouseEvent) => {
  if (isOpen.value && triggerRef.value && floatingRef.value) {
    if (!triggerRef.value.contains(e.target as Node) && !floatingRef.value.contains(e.target as Node)) {
      close()
    }
  }
}

onMounted(() => document.addEventListener('mousedown', onClickOutside))
onUnmounted(() => document.removeEventListener('mousedown', onClickOutside))
</script>

<template>
  <div class="relative w-full">
    <!-- Trigger -->
    <div
      ref="triggerRef"
      class="flex min-h-[36px] w-full items-center justify-between bg-white border border-[var(--color-border-strong)] rounded-md px-3 py-1.5 transition-colors cursor-pointer focus-within:ring-2 focus-within:ring-offset-0 focus-within:ring-[var(--color-border-focus)]/20 focus-within:border-[var(--color-border-focus)]"
      :class="disabled ? 'opacity-50 cursor-not-allowed bg-[var(--color-surface-page)]' : 'hover:border-[var(--color-gray-400)]'"
      tabindex="0"
      @click="toggleOpen"
      @keydown="handleKeyDown"
      @keydown.escape.prevent="close"
    >
      <div class="flex flex-wrap items-center gap-1.5 overflow-hidden flex-1">
        <template v-if="multiple && Array.isArray(modelValue) && modelValue.length">
          <Tag
            v-for="val in modelValue"
            :key="val"
            color="todo"
            :label="getOptionLabel(val)"
            removable
            @click:remove="removeTag(val)"
            class="z-10"
          />
        </template>
        <template v-else-if="!multiple && modelValue !== undefined && modelValue !== ''">
          <span class="text-[14px] text-[var(--color-text-primary)] truncate block">
            {{ getOptionLabel(modelValue) }}
          </span>
        </template>
        <template v-else>
          <span class="text-[14px] text-[var(--color-text-tertiary)] truncate block">
            {{ placeholder }}
          </span>
        </template>
      </div>

      <div class="flex items-center shrink-0 ml-2 text-[var(--color-gray-400)]">
        <svg v-if="loading" class="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <ChevronDown v-else class="w-4 h-4 transition-transform" :class="isOpen ? 'rotate-180' : ''" aria-hidden="true" />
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
          class="z-50 bg-white border border-[var(--color-border)] rounded-md shadow-[--shadow-dropdown] p-1 overflow-hidden flex flex-col"
          :style="{ position: strategy, top: `${y ?? 0}px`, left: `${x ?? 0}px`, minWidth: 'max-content' }"
        >
          <!-- Search -->
          <div v-if="searchable" class="px-2 py-2 border-b border-[var(--color-gray-100)] shrink-0 sticky top-0 bg-white z-10">
            <div class="relative">
              <Search class="absolute left-2 top-1.5 w-4 h-4 text-[var(--color-gray-400)]" aria-hidden="true" />
              <input
                ref="searchInputRef"
                type="text"
                v-model="searchQuery"
                placeholder="Search..."
                class="w-full bg-[var(--color-surface-page)] border border-transparent rounded-md pl-8 pr-2 py-1 text-[13px] text-[var(--color-text-primary)] placeholder-[var(--color-text-tertiary)] focus:outline-none focus:bg-white focus:border-[var(--color-border-focus)] focus:ring-1 focus:ring-[var(--color-border-focus)] transition-colors"
                @keydown="handleKeyDown"
                @keydown.escape.prevent="close"
              />
            </div>
          </div>

          <!-- Options List -->
          <div class="overflow-y-auto max-h-[300px] py-1">
            <div v-if="filteredOptions.length === 0" class="px-3 py-4 text-center text-[13px] text-[var(--color-text-tertiary)]">
              No options found
            </div>

            <template v-for="[groupName, opts] in groupedOptions" :key="groupName">
              <div v-if="hasGroups && groupName !== 'default' && opts.length > 0" class="px-3 py-1.5 mt-1 text-[11px] font-semibold text-[var(--color-text-section)] uppercase tracking-wider">
                {{ groupName }}
              </div>
              
              <div
                v-for="opt in opts"
                :key="opt.value"
                class="flex items-center justify-between px-3 py-2 mx-1 rounded-md cursor-pointer transition-colors"
                :class="[
                  opt.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-surface-nav-hover)]',
                  isSelected(opt.value) && !multiple ? 'bg-[var(--color-surface-nav-active)] text-[var(--color-accent)]' : 'text-[var(--color-text-primary)]',
                  opt === filteredOptions[focusedIndex] ? 'bg-[var(--color-surface-nav-hover)] ring-1 ring-inset ring-[var(--color-border-focus)] outline-none' : ''
                ]"
                @click="selectOption(opt)"
                @mouseenter="focusedIndex = filteredOptions.indexOf(opt)"
              >
                <div class="flex items-center gap-2 overflow-hidden">
                  <component v-if="opt.icon" :is="opt.icon" class="w-4 h-4 shrink-0 text-[var(--color-gray-400)]" />
                  <span class="text-[14px] truncate">{{ opt.label }}</span>
                </div>
                
                <Check v-if="isSelected(opt.value)" class="w-4 h-4 shrink-0 text-[var(--color-accent)]" />
              </div>
            </template>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

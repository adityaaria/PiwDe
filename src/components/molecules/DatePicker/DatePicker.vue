<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useFloating, offset, flip, shift, autoUpdate } from '@floating-ui/vue'

defineOptions({ name: 'DsDatePicker' })

const props = withDefaults(defineProps<{
  modelValue?: Date | (Date | null)[] | null
  placeholder?: string
  disabled?: boolean
  range?: boolean
}>(), {
  modelValue: null,
  placeholder: 'Select date',
  disabled: false,
  range: false
})

const emit = defineEmits<{
  'update:modelValue': [val: Date | (Date | null)[] | null]
}>()

const isOpen = ref(false)

const triggerRef = ref<HTMLElement | null>(null)
const floatingRef = ref<HTMLElement | null>(null)

const { x, y, strategy } = useFloating(triggerRef, floatingRef, {
  open: isOpen,
  placement: 'bottom-start',
  whileElementsMounted: autoUpdate,
  middleware: [
    offset(4),
    flip(),
    shift({ padding: 8 })
  ]
})

// Calendar Logic
const hoverDate = ref<Date | null>(null)
const selectingStart = ref(false)

const currentMonth = ref(
  props.modelValue
    ? (Array.isArray(props.modelValue) ? (props.modelValue[0] || new Date()) : (props.modelValue as Date))
    : new Date()
)

if (!props.modelValue) {
  currentMonth.value.setDate(1)
}

const displayDate = computed(() => {
  if (!props.modelValue) return ''
  const format = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  
  if (props.range && Array.isArray(props.modelValue)) {
    const start = props.modelValue[0]
    const end = props.modelValue[1]
    if (start && end) return `${format(start)} - ${format(end)}`
    if (start) return `${format(start)} - ...`
    return ''
  }
  
  if (!Array.isArray(props.modelValue)) {
    return format(props.modelValue)
  }
  return ''
})

const monthYearString = computed(() => {
  return currentMonth.value.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric'
  })
})

const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

const calendarDays = computed(() => {
  const year = currentMonth.value.getFullYear()
  const month = currentMonth.value.getMonth()
  
  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  
  const daysInMonth = lastDayOfMonth.getDate()
  const startDay = firstDayOfMonth.getDay() // 0 = Sunday
  
  const days = []
  
  // Empty slots for previous month
  for (let i = 0; i < startDay; i++) {
    days.push(null)
  }
  
  // Actual days
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(year, month, i))
  }
  
  return days
})

const isToday = (date: Date) => {
  const today = new Date()
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear()
}

const isSameDate = (d1: Date | null, d2: Date | null) => {
  if (!d1 || !d2) return false
  return d1.getDate() === d2.getDate() &&
         d1.getMonth() === d2.getMonth() &&
         d1.getFullYear() === d2.getFullYear()
}

const isSelected = (date: Date) => {
  if (!props.modelValue) return false
  if (props.range && Array.isArray(props.modelValue)) {
    return isSameDate(date, props.modelValue[0]) || isSameDate(date, props.modelValue[1])
  }
  if (!Array.isArray(props.modelValue)) {
    return isSameDate(date, props.modelValue)
  }
  return false
}

const isInRange = (date: Date) => {
  if (!props.range) return false
  
  let start: Date | null = null
  let end: Date | null = null

  if (Array.isArray(props.modelValue)) {
    start = props.modelValue[0] || null
    end = props.modelValue[1] || null
  }

  // If selecting start and we have a start date and a hover date
  if (selectingStart.value && start && hoverDate.value) {
    const sTime = start.setHours(0,0,0,0)
    const hTime = hoverDate.value.setHours(0,0,0,0)
    const dTime = date.setHours(0,0,0,0)
    
    if (sTime < hTime) return dTime > sTime && dTime < hTime
    return dTime > hTime && dTime < sTime
  }
  
  // If we have a full range selected
  if (start && end) {
    const sTime = start.setHours(0,0,0,0)
    const eTime = end.setHours(0,0,0,0)
    const dTime = date.setHours(0,0,0,0)
    return dTime > Math.min(sTime, eTime) && dTime < Math.max(sTime, eTime)
  }
  
  return false
}

const prevMonth = () => {
  const newDate = new Date(currentMonth.value)
  newDate.setMonth(newDate.getMonth() - 1)
  currentMonth.value = newDate
}

const nextMonth = () => {
  const newDate = new Date(currentMonth.value)
  newDate.setMonth(newDate.getMonth() + 1)
  currentMonth.value = newDate
}

const selectDate = (date: Date) => {
  if (props.range) {
    if (!selectingStart.value || !Array.isArray(props.modelValue) || !props.modelValue[0]) {
      emit('update:modelValue', [date, null])
      selectingStart.value = true
    } else {
      let start = props.modelValue[0]
      let end = date
      if (start && end.getTime() < start.getTime()) {
        const temp = start
        start = end
        end = temp
      }
      emit('update:modelValue', [start, end])
      selectingStart.value = false
      close()
    }
  } else {
    emit('update:modelValue', date)
    close()
  }
}

const toggleOpen = () => {
  if (props.disabled) return
  isOpen.value = !isOpen.value
  if (isOpen.value && props.modelValue) {
    currentMonth.value = Array.isArray(props.modelValue) 
      ? new Date(props.modelValue[0] || new Date())
      : new Date(props.modelValue)
  }
  if (!isOpen.value) {
    selectingStart.value = false
    hoverDate.value = null
  }
}

const close = () => {
  isOpen.value = false
  selectingStart.value = false
  hoverDate.value = null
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
    <button
      ref="triggerRef"
      type="button"
      class="flex w-full min-h-[36px] items-center bg-white border border-[var(--color-border-strong)] rounded-md px-3 py-1.5 transition-colors focus:outline-none focus:border-[var(--color-border-focus)] focus:ring-1 focus:ring-[var(--color-border-focus)]"
      :class="disabled ? 'opacity-50 cursor-not-allowed bg-[var(--color-surface-page)]' : 'hover:border-[var(--color-gray-400)] text-left'"
      @click="toggleOpen"
      @keydown.escape.prevent="close"
    >
      <CalendarIcon class="w-4 h-4 mr-2 text-[var(--color-gray-400)] shrink-0" aria-hidden="true" />
      <span v-if="displayDate" class="text-[14px] text-[var(--color-text-primary)] truncate flex-1">
        {{ displayDate }}
      </span>
      <span v-else class="text-[14px] text-[var(--color-text-tertiary)] truncate flex-1">
        {{ placeholder }}
      </span>
    </button>

    <!-- Calendar Dropdown -->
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
          class="z-50 bg-white border border-[var(--color-border)] rounded-md shadow-[--shadow-dropdown] p-4 w-[280px]"
          :style="{ position: strategy, top: `${y ?? 0}px`, left: `${x ?? 0}px` }"
        >
          <!-- Header -->
          <div class="flex items-center justify-between mb-4">
            <button
              type="button"
              class="p-1 rounded hover:bg-[var(--color-surface-nav-hover)] text-[var(--color-gray-500)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)]"
              @click="prevMonth"
            >
              <ChevronLeft class="w-4 h-4" />
            </button>
            <span class="text-[14px] font-medium text-[var(--color-text-primary)]">{{ monthYearString }}</span>
            <button
              type="button"
              class="p-1 rounded hover:bg-[var(--color-surface-nav-hover)] text-[var(--color-gray-500)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)]"
              @click="nextMonth"
            >
              <ChevronRight class="w-4 h-4" />
            </button>
          </div>

          <!-- Grid -->
          <div class="grid grid-cols-7 gap-y-2 mb-2 text-center">
            <div
              v-for="day in daysOfWeek"
              :key="day"
              class="text-[12px] font-medium text-[var(--color-gray-400)] mb-2"
            >
              {{ day }}
            </div>
            
            <template v-for="(date, i) in calendarDays" :key="i">
              <div v-if="!date"></div>
              <button
                v-else
                type="button"
                class="w-8 h-8 mx-auto rounded-full text-[14px] flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--color-border-focus)]"
                :class="[
                  isSelected(date) ? 'bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-hover)] z-10 relative' : '',
                  isInRange(date) && !isSelected(date) ? 'bg-[var(--color-surface-nav-active)] text-[var(--color-text-primary)]' : '',
                  !isSelected(date) && !isInRange(date) && isToday(date) ? 'border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-surface-nav-active)]' : '',
                  !isSelected(date) && !isInRange(date) && !isToday(date) ? 'text-[var(--color-text-primary)] hover:bg-[var(--color-surface-nav-hover)]' : ''
                ]"
                @mouseenter="hoverDate = date"
                @mouseleave="hoverDate = null"
                @click="selectDate(date)"
              >
                {{ date.getDate() }}
              </button>
            </template>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

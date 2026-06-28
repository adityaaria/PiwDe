<script setup lang="ts">
import { ref, computed } from 'vue'
import { UploadCloud, File as FileIcon, X, AlertCircle } from 'lucide-vue-next'
import Button from '../../atoms/Button/Button.vue'

defineOptions({ name: 'DsFileUpload' })

const props = withDefaults(defineProps<{
  modelValue?: File | File[] | null
  multiple?: boolean
  accept?: string
  maxSize?: number // in bytes
  disabled?: boolean
  loading?: boolean
}>(), {
  modelValue: null,
  multiple: false,
  accept: '*',
  maxSize: 10 * 1024 * 1024, // 10MB default
  disabled: false,
  loading: false
})

const emit = defineEmits<{
  'update:modelValue': [val: File | File[] | null]
  'error': [msg: string]
}>()

const fileInput = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const error = ref('')

const files = computed(() => {
  if (!props.modelValue) return []
  return Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
})

const formatBytes = (bytes: number, decimals = 2) => {
  if (!+bytes) return '0 Bytes'
  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

const triggerFileInput = () => {
  if (props.disabled || props.loading) return
  fileInput.value?.click()
}

const validateFile = (file: File) => {
  if (file.size > props.maxSize) {
    const msg = `File ${file.name} is too large. Max size is ${formatBytes(props.maxSize)}.`
    error.value = msg
    emit('error', msg)
    return false
  }
  // Check accept (simplified check for typical mime types and extensions)
  if (props.accept !== '*' && props.accept) {
    const acceptedTypes = props.accept.split(',').map(t => t.trim().toLowerCase())
    const fileType = file.type.toLowerCase()
    const fileExt = '.' + file.name.split('.').pop()?.toLowerCase()
    
    const isValid = acceptedTypes.some(type => {
      if (type.startsWith('.')) return fileExt === type
      if (type.endsWith('/*')) return fileType.startsWith(type.replace('/*', ''))
      return fileType === type
    })
    
    if (!isValid) {
      const msg = `File ${file.name} format is not accepted.`
      error.value = msg
      emit('error', msg)
      return false
    }
  }
  return true
}

const handleFiles = (newFiles: FileList | File[]) => {
  error.value = ''
  const validFiles: File[] = []
  
  for (let i = 0; i < newFiles.length; i++) {
    if (validateFile(newFiles[i])) {
      validFiles.push(newFiles[i])
    }
  }
  
  if (validFiles.length === 0) return

  if (props.multiple) {
    const current = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    emit('update:modelValue', [...current, ...validFiles])
  } else {
    emit('update:modelValue', validFiles[0])
  }
}

const onDrop = (e: DragEvent) => {
  isDragging.value = false
  if (props.disabled || props.loading) return
  if (e.dataTransfer?.files) {
    handleFiles(e.dataTransfer.files)
  }
}

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  if (target.files) {
    handleFiles(target.files)
    // Reset input so the same file can be selected again if removed
    target.value = ''
  }
}

const removeFile = (index: number) => {
  if (props.disabled) return
  if (props.multiple && Array.isArray(props.modelValue)) {
    const newFiles = [...props.modelValue]
    newFiles.splice(index, 1)
    emit('update:modelValue', newFiles.length ? newFiles : null)
  } else {
    emit('update:modelValue', null)
  }
}
</script>

<template>
  <div class="w-full flex flex-col gap-2">
    <!-- Dropzone Area -->
    <div
      class="relative flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-lg transition-colors cursor-pointer text-center group"
      :class="[
        disabled ? 'opacity-50 cursor-not-allowed bg-[var(--color-surface-page)] border-[var(--color-border)]' : 
        isDragging ? 'border-[var(--color-primary)] bg-[var(--color-primary-subtle)]' : 
        'border-[var(--color-border)] bg-[var(--color-surface-base)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface-raised)]'
      ]"
      @dragenter.prevent="isDragging = true"
      @dragleave.prevent="isDragging = false"
      @dragover.prevent
      @drop.prevent="onDrop"
      @click="triggerFileInput"
      @keydown.enter.prevent="triggerFileInput"
      @keydown.space.prevent="triggerFileInput"
      tabindex="0"
      role="button"
      aria-label="Upload file"
    >
      <input
        ref="fileInput"
        type="file"
        class="hidden"
        :multiple="multiple"
        :accept="accept"
        :disabled="disabled || loading"
        @change="onFileChange"
      />
      
      <div class="p-3 bg-[var(--color-surface-raised)] rounded-full mb-3 group-hover:bg-white transition-colors" :class="isDragging ? 'bg-white' : ''">
        <UploadCloud class="w-6 h-6 text-[var(--color-text-secondary)]" :class="isDragging ? 'text-[var(--color-primary)]' : ''" />
      </div>
      
      <div class="text-[14px] text-[var(--color-text-primary)] mb-1">
        <span class="font-medium text-[var(--color-primary)] hover:underline">Click to upload</span> or drag and drop
      </div>
      <div class="text-[12px] text-[var(--color-text-tertiary)]">
        {{ accept !== '*' ? accept : 'Any file' }} up to {{ formatBytes(maxSize) }}
      </div>
      
      <!-- Loading Overlay -->
      <div v-if="loading" class="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center rounded-lg z-10">
        <div class="flex items-center gap-2 text-[var(--color-primary)] font-medium text-[14px]">
          <svg class="animate-spin w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Uploading...
        </div>
      </div>
    </div>

    <!-- Error Message -->
    <div v-if="error" class="flex items-start gap-1.5 text-[12px] text-red-600">
      <AlertCircle class="w-4 h-4 shrink-0" />
      <span>{{ error }}</span>
    </div>

    <!-- Selected Files List -->
    <div v-if="files.length > 0" class="flex flex-col gap-2 mt-2">
      <div
        v-for="(file, idx) in files"
        :key="file.name + file.size"
        class="flex items-center gap-3 p-3 rounded-md border border-[var(--color-border)] bg-[var(--color-surface-base)]"
      >
        <div class="p-2 bg-[var(--color-primary-subtle)] rounded text-[var(--color-primary)] shrink-0">
          <FileIcon class="w-4 h-4" />
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-[13px] font-medium text-[var(--color-text-primary)] truncate">{{ file.name }}</p>
          <p class="text-[11px] text-[var(--color-text-tertiary)]">{{ formatBytes(file.size) }}</p>
        </div>
        <button
          type="button"
          class="p-1 text-[var(--color-text-tertiary)] hover:text-red-600 hover:bg-red-50 rounded transition-colors shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-red-600"
          @click.stop="removeFile(idx)"
          :disabled="disabled || loading"
          aria-label="Remove file"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

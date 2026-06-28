import { ref, readonly } from 'vue'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface ToastOptions {
  title: string
  description?: string
  type?: ToastType
  duration?: number
  dismissible?: boolean
}

export interface Toast extends ToastOptions {
  id: string
  type: ToastType
  duration: number
  dismissible: boolean
  createdAt: number
}

const toasts = ref<Toast[]>([])
let toastCounter = 0
const MAX_TOASTS = 5

export function useToast() {
  function show(options: ToastOptions) {
    const id = `toast-${++toastCounter}`
    const toast: Toast = {
      id,
      title: options.title,
      description: options.description,
      type: options.type || 'info',
      duration: options.duration ?? 4000,
      dismissible: options.dismissible ?? true,
      createdAt: Date.now()
    }

    // Add to top of stack
    toasts.value.unshift(toast)

    // Enforce max toasts limit
    if (toasts.value.length > MAX_TOASTS) {
      toasts.value.splice(MAX_TOASTS)
    }

    // Auto dismiss
    if (toast.duration > 0) {
      setTimeout(() => {
        dismiss(id)
      }, toast.duration)
    }

    return id
  }

  function success(title: string, description?: string) {
    return show({ title, description, type: 'success' })
  }

  function error(title: string, description?: string) {
    return show({ title, description, type: 'error' })
  }

  function warning(title: string, description?: string) {
    return show({ title, description, type: 'warning' })
  }

  function info(title: string, description?: string) {
    return show({ title, description, type: 'info' })
  }

  function dismiss(id: string) {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index > -1) {
      toasts.value.splice(index, 1)
    }
  }

  function dismissAll() {
    toasts.value = []
  }

  return {
    toasts: readonly(toasts),
    show,
    success,
    error,
    warning,
    info,
    dismiss,
    dismissAll,
  }
}

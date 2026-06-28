import { ref, computed, type Ref } from 'vue'

export interface TableSortState {
  column: string
  direction: 'asc' | 'desc'
}

export interface UseTableOptions<T> {
  data: Ref<T[]>
  initialSort?: TableSortState
  rowsPerPage?: number
}

export function useTable<T>(options: UseTableOptions<T>) {
  const { data, initialSort, rowsPerPage = 10 } = options

  // Sorting
  const sortState = ref<TableSortState | null>(initialSort || null)

  const handleSort = (column: string) => {
    if (sortState.value?.column === column) {
      if (sortState.value.direction === 'asc') {
        sortState.value.direction = 'desc'
      } else {
        sortState.value = null // reset
      }
    } else {
      sortState.value = { column, direction: 'asc' }
    }
  }

  // Selection
  const selectedRows = ref<Set<any>>(new Set())

  const toggleSelection = (id: any) => {
    if (selectedRows.value.has(id)) {
      selectedRows.value.delete(id)
    } else {
      selectedRows.value.add(id)
    }
  }

  const toggleAll = (ids: any[]) => {
    if (selectedRows.value.size === ids.length && ids.length > 0) {
      selectedRows.value.clear()
    } else {
      ids.forEach(id => selectedRows.value.add(id))
    }
  }

  const isAllSelected = computed(() => {
    const total = data.value.length
    return total > 0 && selectedRows.value.size === total
  })

  const isIndeterminate = computed(() => {
    return selectedRows.value.size > 0 && selectedRows.value.size < data.value.length
  })

  // Pagination
  const currentPage = ref(1)
  
  const totalPages = computed(() => {
    return Math.ceil(data.value.length / rowsPerPage)
  })

  // Processed Data
  const sortedData = computed(() => {
    let result = [...data.value]
    
    if (sortState.value) {
      const { column, direction } = sortState.value
      result.sort((a: any, b: any) => {
        const valA = a[column]
        const valB = b[column]
        if (valA < valB) return direction === 'asc' ? -1 : 1
        if (valA > valB) return direction === 'asc' ? 1 : -1
        return 0
      })
    }
    
    return result
  })

  const paginatedData = computed(() => {
    const start = (currentPage.value - 1) * rowsPerPage
    const end = start + rowsPerPage
    return sortedData.value.slice(start, end)
  })

  return {
    sortState,
    handleSort,
    selectedRows,
    toggleSelection,
    toggleAll,
    isAllSelected,
    isIndeterminate,
    currentPage,
    totalPages,
    paginatedData,
    sortedData
  }
}

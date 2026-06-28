<script setup lang="ts">
import { ref, watch } from 'vue'
import { ChevronRight, Folder, File as FileIcon } from 'lucide-vue-next'

defineOptions({ name: 'DsTreeItem' })

export interface TreeNode {
  id: string | number
  label: string
  icon?: any
  children?: TreeNode[]
  expanded?: boolean
  disabled?: boolean
}

const props = withDefaults(defineProps<{
  node: TreeNode
  level?: number
  selectedId?: string | number | null
}>(), {
  level: 0,
  selectedId: null
})

const emit = defineEmits<{
  'select': [node: TreeNode]
  'toggle': [node: TreeNode, expanded: boolean]
}>()

const isExpanded = ref(props.node.expanded ?? false)

watch(() => props.node.expanded, (newVal) => {
  if (newVal !== undefined) {
    isExpanded.value = newVal
  }
})

const hasChildren = computed(() => {
  return props.node.children && props.node.children.length > 0
})

import { computed } from 'vue'

const toggle = () => {
  if (hasChildren.value) {
    isExpanded.value = !isExpanded.value
    emit('toggle', props.node, isExpanded.value)
  }
}

const select = () => {
  if (props.node.disabled) return
  emit('select', props.node)
}

const onChildSelect = (node: TreeNode) => {
  emit('select', node)
}

const onChildToggle = (node: TreeNode, expanded: boolean) => {
  emit('toggle', node, expanded)
}
</script>

<template>
  <div class="select-none">
    <!-- Node Content -->
    <div
      class="flex items-center py-1.5 px-2 rounded-md cursor-pointer transition-colors"
      :class="[
        node.disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-surface-nav-hover)]',
        selectedId === node.id ? 'bg-[var(--color-surface-nav-active)] text-[var(--color-primary)]' : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
      ]"
      :style="{ paddingLeft: `${level * 1.5 + 0.5}rem` }"
      @click="select"
      @dblclick="toggle"
    >
      <!-- Expander Icon -->
      <div 
        class="w-5 h-5 flex items-center justify-center shrink-0 mr-1"
        :class="hasChildren ? 'cursor-pointer hover:bg-black/5 rounded' : 'invisible'"
        @click.stop="toggle"
      >
        <ChevronRight 
          class="w-4 h-4 transition-transform duration-200"
          :class="isExpanded ? 'rotate-90 text-[var(--color-text-primary)]' : 'text-[var(--color-gray-400)]'"
        />
      </div>
      
      <!-- Node Icon -->
      <div class="mr-2 shrink-0">
        <component v-if="node.icon" :is="node.icon" class="w-4 h-4" />
        <Folder v-else-if="hasChildren" class="w-4 h-4" :class="isExpanded ? 'text-[var(--color-primary)] fill-[var(--color-primary-subtle)]' : 'text-[var(--color-gray-400)]'" />
        <FileIcon v-else class="w-4 h-4 text-[var(--color-gray-400)]" />
      </div>
      
      <!-- Label -->
      <span class="text-[13px] font-medium truncate select-none">{{ node.label }}</span>
    </div>

    <!-- Children -->
    <div v-if="hasChildren" v-show="isExpanded">
      <DsTreeItem
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        :level="level + 1"
        :selected-id="selectedId"
        @select="onChildSelect"
        @toggle="onChildToggle"
      />
    </div>
  </div>
</template>

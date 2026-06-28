<script setup lang="ts">
import { ref } from 'vue'
import TreeItem, { type TreeNode } from './TreeItem.vue'

defineOptions({ name: 'DsTreeView' })

const props = withDefaults(defineProps<{
  nodes: TreeNode[]
  selectedId?: string | number | null
}>(), {
  selectedId: null
})

const emit = defineEmits<{
  'update:selectedId': [id: string | number]
  'select': [node: TreeNode]
  'toggle': [node: TreeNode, expanded: boolean]
}>()

const onSelect = (node: TreeNode) => {
  emit('update:selectedId', node.id)
  emit('select', node)
}

const onToggle = (node: TreeNode, expanded: boolean) => {
  emit('toggle', node, expanded)
}
</script>

<template>
  <div class="w-full bg-[var(--color-surface-base)] rounded-md py-1 border border-[var(--color-border)] overflow-y-auto max-h-[400px]">
    <div v-if="nodes.length === 0" class="p-4 text-center text-[13px] text-[var(--color-text-tertiary)]">
      No data available
    </div>
    <TreeItem
      v-for="node in nodes"
      :key="node.id"
      :node="node"
      :selected-id="selectedId"
      @select="onSelect"
      @toggle="onToggle"
    />
  </div>
</template>

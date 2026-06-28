<script setup lang="ts">
import { ref } from 'vue'
import { HardDrive, Folder, Image, FileText, Settings, Users } from 'lucide-vue-next'
import TreeView from './TreeView.vue'

const playgroundSelectedId = ref<string | number>('1-1')

const selectedId = ref<string | number>('1-1')

const orgNodes = [
  {
    id: '1',
    label: 'Headquarters',
    icon: HardDrive,
    expanded: true,
    children: [
      {
        id: '1-1',
        label: 'Engineering',
        icon: Users,
        expanded: true,
        children: [
          { id: '1-1-1', label: 'Frontend Team', icon: Users },
          { id: '1-1-2', label: 'Backend Team', icon: Users },
          { id: '1-1-3', label: 'DevOps', icon: Settings }
        ]
      },
      {
        id: '1-2',
        label: 'Design',
        icon: Users,
        children: [
          { id: '1-2-1', label: 'UI/UX', icon: Image },
          { id: '1-2-2', label: 'Research', icon: FileText }
        ]
      }
    ]
  },
  {
    id: '2',
    label: 'Branch Office (Remote)',
    icon: HardDrive,
    children: [
      { id: '2-1', label: 'Sales', icon: Users },
      { id: '2-2', label: 'Marketing', icon: Users }
    ]
  }
]
</script>

<template>
  <Story title="Molecules/TreeView" icon="lucide:git-merge">
    <Variant title="Playground">
      <div class="p-4 max-w-sm">
        <TreeView
          :nodes="orgNodes"
          v-model:selectedId="playgroundSelectedId"
        />
        <div class="mt-4 text-xs text-gray-500">
          Selected Node ID: {{ playgroundSelectedId }}
        </div>
      </div>
      <template #controls>
        <HstText v-model="playgroundSelectedId" title="Selected ID" />
      </template>
    </Variant>
    
    <Variant title="Organization Chart">
      <div class="p-4 max-w-sm">
        <TreeView
          :nodes="orgNodes"
          v-model:selectedId="selectedId"
        />
      </div>
    </Variant>

  </Story>
</template>

<docs lang="md">
# TreeView

The `TreeView` component represents hierarchical data structures, like file directories or organization charts.

## Props
- **nodes** (`TreeNode[]`): The data array representing the tree structure.
- **selectedId** (`string | number | null`, optional): The ID of the currently selected node (supports `v-model:selectedId`).

## TreeNode Structure
```ts
interface TreeNode {
  id: string | number
  label: string
  icon?: Component
  expanded?: boolean
  children?: TreeNode[]
}
```

## Events
- **update:selectedId**: Emitted when a new node is selected.
- **select**: Emitted with the full node object when selected.
- **toggle**: Emitted with the node object and its new expanded state when a folder is toggled.
</docs>

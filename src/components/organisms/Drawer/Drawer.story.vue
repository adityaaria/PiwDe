<script setup lang="ts">
import { ref } from 'vue'
import { Settings } from 'lucide-vue-next'
import Drawer from './Drawer.vue'
import Button from '../../atoms/Button/Button.vue'
import { useModal } from '../../../composables/useModal'

const { isOpen, open, close } = useModal()
const position = ref<'right' | 'left' | 'bottom'>('right')
const size = ref<'sm' | 'md' | 'lg'>('md')
const variant = ref<'edge' | 'floating'>('edge')
const persistent = ref(false)

const openDrawer = (pos: 'right' | 'left' | 'bottom', s: 'sm' | 'md' | 'lg', v: 'edge' | 'floating' = 'edge') => {
  position.value = pos
  size.value = s
  variant.value = v
  open()
}
</script>

<template>
  <Story title="Organisms/Drawer" :layout="{ type: 'single', iframe: true }">
    <Variant title="Playground">
      <div class="p-8 space-y-6">
        <h2 class="text-lg font-medium">Trigger Drawer</h2>
        
        <div>
          <h3 class="text-sm font-medium mb-3 text-[var(--color-text-secondary)]">Right Drawer (Default)</h3>
          <div class="flex flex-wrap gap-4">
            <Button variant="secondary" @click="openDrawer('right', 'sm')">Right Small</Button>
            <Button variant="secondary" @click="openDrawer('right', 'md')">Right Medium</Button>
            <Button variant="secondary" @click="openDrawer('right', 'lg')">Right Large</Button>
            <Button variant="primary" @click="openDrawer('right', 'md', 'floating')">Right Floating Modal</Button>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-medium mb-3 text-[var(--color-text-secondary)]">Left Drawer</h3>
          <div class="flex flex-wrap gap-4">
            <Button variant="secondary" @click="openDrawer('left', 'md')">Left Medium</Button>
          </div>
        </div>

        <div>
          <h3 class="text-sm font-medium mb-3 text-[var(--color-text-secondary)]">Bottom Drawer</h3>
          <div class="flex flex-wrap gap-4">
            <Button variant="secondary" @click="openDrawer('bottom', 'md')">Bottom Medium</Button>
          </div>
        </div>

        <div class="pt-4 border-t border-[var(--color-border)]">
          <label class="flex items-center gap-2 text-sm">
            <input type="checkbox" v-model="persistent" />
            Persistent (Click outside to close disabled)
          </label>
        </div>
      </div>

      <Drawer
        v-model="isOpen"
        :position="position"
        :size="size"
        :variant="variant"
        title="Settings"
        :icon="Settings"
        :persistent="persistent"
        @close="close"
      >
        <div class="space-y-4 text-sm text-[var(--color-text-secondary)]">
          <p>
            Configure your application settings here.
          </p>
          <div class="space-y-4 mt-6">
            <div class="flex items-center justify-between">
              <span>Enable notifications</span>
              <div class="w-10 h-6 bg-[var(--color-gray-200)] rounded-full"></div>
            </div>
            <div class="flex items-center justify-between">
              <span>Dark mode</span>
              <div class="w-10 h-6 bg-[var(--color-gray-200)] rounded-full"></div>
            </div>
          </div>
          <div class="mt-8">
            <p v-for="i in 5" :key="i" class="mb-4">
              This is some scrollable content inside the drawer. Notice how the header and footer remain fixed while this area scrolls.
            </p>
          </div>
        </div>
        <template #footer>
          <Button variant="secondary" @click="close">Cancel</Button>
          <Button variant="primary" @click="close">Save</Button>
        </template>
      </Drawer>
    </Variant>
  </Story>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import DropdownMenu, { type DropdownMenuItem } from './DropdownMenu.vue'
import Button from '../../atoms/Button/Button.vue'
import { User, Settings, LogOut, Plus, Mail, MessageSquare } from 'lucide-vue-next'

const lastAction = ref('')

const handleSelect = (key: string) => {
  lastAction.value = key
}

const items: DropdownMenuItem[] = [
  { key: 'profile', label: 'Profile', icon: User, shortcut: '⇧⌘P' },
  { key: 'settings', label: 'Settings', icon: Settings, shortcut: '⌘S' },
  {
    key: 'invite', label: 'Invite users', icon: Plus, children: [
      { key: 'email', label: 'Email', icon: Mail },
      { key: 'message', label: 'Message', icon: MessageSquare },
      { key: 'more_divider', divider: true },
      { key: 'more', label: 'More options...' }
    ]
  },
  { key: 'divider_1', divider: true },
  { key: 'logout', label: 'Log out', icon: LogOut, shortcut: '⇧⌘Q', danger: true }
]
</script>

<template>
  <Story title="Organisms/DropdownMenu" :layout="{ type: 'single', iframe: true }">
    <Variant title="Nested Playground">
      <div class="flex items-start justify-center min-h-[400px] p-12">
        <DropdownMenu :items="items" @select="handleSelect">
          <template #trigger>
            <Button variant="secondary">Open Menu</Button>
          </template>
        </DropdownMenu>
        
        <div class="fixed bottom-4 right-4 bg-[var(--color-surface-nav-hover)] p-3 rounded text-sm text-[var(--color-text-secondary)]">
          Last action: <strong class="text-black">{{ lastAction || 'none' }}</strong>
        </div>
      </div>
    </Variant>
  </Story>
</template>

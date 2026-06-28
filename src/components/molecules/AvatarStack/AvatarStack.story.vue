<script setup lang="ts">
import { ref } from 'vue'
import AvatarStack from './AvatarStack.vue'

const max = ref(4)

const defaultUsers = [
  { name: 'Alice', src: 'https://i.pravatar.cc/150?u=alice' },
  { name: 'Bob', src: 'https://i.pravatar.cc/150?u=bob' },
  { name: 'Charlie', src: 'https://i.pravatar.cc/150?u=charlie' },
  { name: 'Dave', src: 'https://i.pravatar.cc/150?u=dave' },
  { name: 'Eve', src: 'https://i.pravatar.cc/150?u=eve' },
  { name: 'Frank', src: 'https://i.pravatar.cc/150?u=frank' },
]
</script>

<template>
  <Story title="Molecules/AvatarStack">
    <Variant title="Playground">
      <div class="p-6">
        <AvatarStack :users="defaultUsers" :max="max" />
      </div>
      <template #controls>
        <HstNumber v-model="max" title="Max Avatars" />
      </template>
    </Variant>

    <Variant title="Few Users">
      <div class="p-6">
        <AvatarStack :users="defaultUsers.slice(0, 3)" :max="4" />
      </div>
    </Variant>

    <Variant title="Many Users">
      <div class="p-6">
        <AvatarStack :users="defaultUsers" :max="3" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# AvatarStack

The `AvatarStack` component displays a collection of `Avatar` components overlapping each other. It is useful for showing a list of participants, contributors, or online users.

## Props
- **users** (`User[]`): An array of user objects, where each user has a `name` (`string`) and an optional `src` (`string`) for their avatar image.
- **max** (`number`, optional): The maximum number of avatars to display before showing a "+X" overflow indicator. Default is `4`.
</docs>

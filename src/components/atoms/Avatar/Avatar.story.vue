<script setup lang="ts">
import { ref } from 'vue'
import Avatar from './Avatar.vue'
import AvatarStack from '../../molecules/AvatarStack/AvatarStack.vue'

const size = ref<'24' | '28' | '32' | '40'>('32')
const name = ref('Jane Doe')
const src = ref('')

const mockUsers = [
  { name: 'Alice Adams' },
  { name: 'Bob Brown' },
  { name: 'Charlie Clark' },
  { name: 'Diana Davis' },
  { name: 'Evan Evans' },
  { name: 'Fiona Fox' },
]
</script>

<template>
  <Story title="Atoms/Avatar" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Playground">
      <div class="flex items-center justify-center p-8 bg-white rounded-md min-h-[100px]">
        <Avatar :name="name" :size="size" :src="src" />
      </div>
      <template #controls>
        <HstText v-model="name" title="Name" />
        <HstText v-model="src" title="Image URL" />
        <HstSelect v-model="size" title="Size" :options="['24','28','32','40']" />
      </template>
    </Variant>

    <Variant title="Sizes">
      <div class="flex items-center gap-4 p-4 bg-white rounded-md">
        <Avatar name="A" size="24" />
        <Avatar name="B" size="28" />
        <Avatar name="C" size="32" />
        <Avatar name="D" size="40" />
      </div>
    </Variant>

    <Variant title="With Image">
      <div class="flex items-center gap-4 p-4 bg-white rounded-md">
        <Avatar name="Jane Doe" size="40" src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
        <Avatar name="Jane Doe" size="32" src="https://i.pravatar.cc/150?u=a042581f4e29026024d" />
      </div>
    </Variant>
    
    <Variant title="Avatar Stack">
      <div class="p-8 bg-white rounded-md">
        <h4 class="mb-4 text-sm text-[var(--color-gray-500)]">Default (Max 4)</h4>
        <AvatarStack :users="mockUsers" />
        
        <h4 class="mt-8 mb-4 text-sm text-[var(--color-gray-500)]">Max 2</h4>
        <AvatarStack :users="mockUsers" :max="2" />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Avatar

Avatars are used to represent users or entities in the application.

## When to use

Use Avatars to visually represent a person. They display an image if provided, otherwise falling back to the person's initials. The background color for initials is pseudo-randomly generated based on the name.

## Props

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `undefined` | The URL of the avatar image. |
| `name` | `string` | `'User'` | The name of the user, used for generating initials and alt text. |
| `size` | `'24' \| '28' \| '32' \| '40'` | `'32'` | The size of the avatar in pixels. |
</docs>

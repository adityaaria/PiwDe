<script setup lang="ts">
import Divider from './Divider.vue'
</script>

<template>
  <Story title="Atoms/Divider" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Default">
      <div class="flex flex-col p-8 bg-white rounded-md">
        <p class="text-sm text-[var(--color-text-secondary)] mb-4">Content above</p>
        <Divider />
        <p class="text-sm text-[var(--color-text-secondary)] mt-4">Content below</p>
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Divider

A placeholder for a Divider component.

## When to use

Dividers are used to separate content into clear groups or sections.

## Props

- *Coming soon*
</docs>

<script setup lang="ts">
import { ref } from 'vue'
import EmptyState from './EmptyState.vue'
import Button from '../../atoms/Button/Button.vue'
import { Search } from 'lucide-vue-next'
</script>

<template>
  <Story title="Organisms/EmptyState" :layout="{ type: 'grid', width: 400 }">
    <Variant title="Default (md)">
      <div class="border border-dashed border-[var(--color-border)] rounded-md bg-white">
        <EmptyState
          title="No projects found"
          description="Get started by creating a new project."
        >
          <template #action>
            <Button variant="primary">Create Project</Button>
          </template>
        </EmptyState>
      </div>
    </Variant>

    <Variant title="Small (Table empty state)">
      <div class="border border-[var(--color-border)] rounded-md bg-white">
        <div class="border-b border-[var(--color-border)] bg-[var(--color-gray-50)] p-4 text-sm font-medium text-[var(--color-text-secondary)]">
          Table Header
        </div>
        <EmptyState
          size="sm"
          title="No results found"
          description="Try adjusting your search filters."
          :icon="Search"
        >
          <template #action>
            <Button variant="secondary" size="sm">Clear Filters</Button>
          </template>
        </EmptyState>
      </div>
    </Variant>

    <Variant title="Large (Page empty state)">
      <div class="border border-dashed border-[var(--color-border)] rounded-md bg-white">
        <EmptyState
          size="lg"
          title="Welcome to Dashboard"
          description="This is where you will see your activity. Connect an account to get started."
        >
          <template #action>
            <Button variant="primary" size="lg">Connect Account</Button>
          </template>
        </EmptyState>
      </div>
    </Variant>
  </Story>
</template>

<script setup lang="ts">
import EmptyState from '../../organisms/EmptyState/EmptyState.vue'
import Button from '../../atoms/Button/Button.vue'
import { FolderPlus, Search, Inbox } from 'lucide-vue-next'
</script>

<template>
  <Story title="Playbook/Patterns/Empty States" :layout="{ type: 'single', iframe: true }">
    <Variant title="Common Use Cases">
      <div class="p-12 space-y-12 bg-[var(--color-surface-page)] min-h-screen">
        
        <!-- Onboarding / First Use -->
        <section>
          <h3 class="text-sm font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-4">First Use / Onboarding</h3>
          <div class="bg-white border border-[var(--color-border)] rounded-lg overflow-hidden">
            <EmptyState
              size="lg"
              title="Create your first project"
              description="Projects help you organize tasks, manage team members, and track progress all in one place."
              :icon="FolderPlus"
            >
              <template #action>
                <Button variant="primary">New Project</Button>
              </template>
            </EmptyState>
          </div>
        </section>

        <!-- No Search Results -->
        <section>
          <h3 class="text-sm font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-4">No Search Results</h3>
          <div class="bg-white border border-[var(--color-border)] rounded-lg overflow-hidden max-w-2xl">
            <EmptyState
              size="md"
              title="No results found"
              description="We couldn't find anything matching 'xyz123'. Try adjusting your search or filters."
              :icon="Search"
            >
              <template #action>
                <Button variant="secondary">Clear Search</Button>
              </template>
            </EmptyState>
          </div>
        </section>

        <!-- Empty Inbox / Cleared State -->
        <section>
          <h3 class="text-sm font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wider mb-4">Cleared State (Inbox Zero)</h3>
          <div class="bg-white border border-[var(--color-border)] rounded-lg overflow-hidden max-w-sm">
            <EmptyState
              size="sm"
              title="You're all caught up!"
              description="No new notifications."
              :icon="Inbox"
            />
          </div>
        </section>

      </div>
    </Variant>
  </Story>
</template>

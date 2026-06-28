<script setup lang="ts">
// Trigger typecheck
import KanbanColumn from '../../organisms/KanbanColumn/KanbanColumn.vue'
import KanbanCard from '../../organisms/KanbanCard/KanbanCard.vue'
import PageHeader from '../../organisms/PageHeader/PageHeader.vue'
import Button from '../../atoms/Button/Button.vue'
import { Plus, Filter } from 'lucide-vue-next'
</script>

<template>
  <Story title="Playbook/Patterns/Kanban Board" :layout="{ type: 'single', iframe: true }">
    <Variant title="Board Layout">
      <div class="bg-[var(--color-surface-page)] h-screen flex flex-col overflow-hidden">
        <PageHeader title="Design System Tasks" description="Track the progress of the Vue 3 Design System.">
          <template #actions>
            <Button variant="secondary" icon-position="left">
              <template #icon><Filter class="w-4 h-4" /></template>
              Filter
            </Button>
            <Button variant="primary" icon-position="left">
              <template #icon><Plus class="w-4 h-4" /></template>
              New Issue
            </Button>
          </template>
        </PageHeader>

        <!-- Board Area (Horizontal Scroll) -->
        <main class="flex-1 overflow-x-auto overflow-y-hidden p-6">
          <div class="flex h-full items-start gap-6 w-max pb-4">
            
            <!-- Column 1 -->
            <KanbanColumn title="Backlog" :count="3">
              <KanbanCard
                id="task-1"
                title="Create DataTable Pattern Page"
                id-label="DS-14"
                :tags="['Documentation']"
                avatar-src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
                priority="high"
              />
              <KanbanCard
                id="task-2"
                title="Review new modal animations"
                id-label="DS-15"
                :tags="['Design']"
                priority="medium"
              />
            </KanbanColumn>

            <!-- Column 2 -->
            <KanbanColumn title="In Progress" :count="2">
              <KanbanCard
                id="task-3"
                title="Implement DatePicker"
                id-label="DS-16"
                :tags="['Component']"
                avatar-src="https://i.pravatar.cc/150?u=a04258114e29026702d"
                priority="high"
              />
            </KanbanColumn>

            <!-- Column 3 -->
            <KanbanColumn title="In Review" :count="1">
              <KanbanCard
                id="task-4"
                title="Toast Notification System"
                id-label="DS-12"
                :tags="['Component', 'Feedback']"
                avatar-src="https://i.pravatar.cc/150?u=a042581f4e29026704f"
                priority="low"
              />
            </KanbanColumn>

            <!-- Column 4 -->
            <KanbanColumn title="Done" :count="12" />

          </div>
        </main>
      </div>
    </Variant>
  </Story>
</template>

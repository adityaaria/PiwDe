<script setup lang="ts">
import { useScrollRevealList, useScrollReveal } from '../../composables/useScrollReveal'
import { ref, watch } from 'vue'

import Button from '../atoms/Button/Button.vue'
import Badge from '../atoms/Badge/Badge.vue'
import Tag from '../atoms/Tag/Tag.vue'
import Input from '../atoms/Input/Input.vue'
import AvatarStack from '../molecules/AvatarStack/AvatarStack.vue'
import ProgressBar from '../molecules/ProgressBar/ProgressBar.vue'
import KanbanCard from '../organisms/KanbanCard/KanbanCard.vue'
import DataTable from '../organisms/DataTable/DataTable.vue'
import Card from '../organisms/Card/Card.vue'
import { Search, X } from 'lucide-vue-next'

defineOptions({ name: 'ComponentsSection' })

const { containerEl, visibleIndices } = useScrollRevealList(80, 0.1)

// Progress bars state
const p1 = ref(0)
const p2 = ref(0)
const p3 = ref(0)
const { el: progressWrapper, isVisible: progressVisible } = useScrollReveal(0.5)

watch(progressVisible, (val) => {
  if (val) {
    setTimeout(() => { p1.value = 72 }, 200)
    setTimeout(() => { p2.value = 58 }, 400)
    setTimeout(() => { p3.value = 23 }, 600)
  }
})

const tableColumns = [
  { key: 'project', label: 'Project' },
  { key: 'status', label: 'Status' },
  { key: 'due', label: 'Due' },
]
const tableData = [
  { id: 1, project: 'Design System', status: 'In Progress', due: 'Oct 12' },
  { id: 2, project: 'Website Redesign', status: 'Done', due: 'Sep 30' },
  { id: 3, project: 'Mobile App', status: 'Blocked', due: 'Nov 05' },
]
</script>

<template>
  <section id="components" class="py-24 px-6 md:px-10 max-w-[1200px] mx-auto w-full">
    
    <div class="mb-12">
      <div class="text-[11px] font-bold tracking-[0.15em] uppercase text-[var(--lp-accent)] mb-4">
        Library
      </div>
      <h2 class="text-3xl md:text-4xl font-[800] tracking-tight text-[var(--lp-text-1)] mb-4">
        Komponen interaktif
      </h2>
      <p class="text-[16px] text-[var(--lp-text-2)] max-w-2xl">
        Semua komponen menggunakan token. Hover untuk melihat interaction state.
      </p>
    </div>

    <div ref="containerEl" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      
      <!-- Card 1: Button -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(0) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Button</div>
        <div class="comp-preview-light">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </div>
      </div>

      <!-- Card 2: Badge -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(1) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Badge — Status</div>
        <div class="comp-preview-light">
          <Badge variant="progress" show-dot>In Progress</Badge>
          <Badge variant="done" show-dot>Done</Badge>
          <Badge variant="blocked" show-dot>Blocked</Badge>
          <Badge variant="todo" show-dot>To Do</Badge>
        </div>
      </div>

      <!-- Card 3: Tag -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(2) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Tag</div>
        <div class="comp-preview-light">
          <Tag variant="progress">UI Design</Tag>
          <Tag variant="todo">Mobile</Tag>
          <Tag variant="done">Done</Tag>
          <Tag variant="blocked">Research</Tag>
        </div>
      </div>

      <!-- Card 4: Avatar Stack -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(3) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Avatar Stack</div>
        <div class="comp-preview-light">
          <AvatarStack 
            :users="[
              { name: 'Alice', src: 'https://i.pravatar.cc/150?u=1' },
              { name: 'Bob', src: 'https://i.pravatar.cc/150?u=2' },
              { name: 'Charlie', src: 'https://i.pravatar.cc/150?u=3' },
              { name: 'Diana', src: 'https://i.pravatar.cc/150?u=4' },
              { name: 'Eve', src: 'https://i.pravatar.cc/150?u=5' }
            ]" 
            :max="4" 
          />
        </div>
      </div>

      <!-- Card 5: Input -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(4) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Input</div>
        <div class="comp-preview-light flex-col !items-stretch">
          <Input placeholder="Search..." :prefixIcon="Search" />
          <Input modelValue="user@" :error="true" />
        </div>
      </div>

      <!-- Card 6: Progress Bar -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(5) }" ref="progressWrapper">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Progress Bar</div>
        <div class="comp-preview-light flex-col !items-stretch">
          
          <div class="flex flex-col gap-1 w-full">
            <div class="flex justify-between text-[11px] font-medium"><span>Development</span><span>{{ p1 }}%</span></div>
            <ProgressBar :value="p1" :max="100" color="accent" />
          </div>
          
          <div class="flex flex-col gap-1 w-full">
            <div class="flex justify-between text-[11px] font-medium"><span>Design</span><span>{{ p2 }}%</span></div>
            <ProgressBar :value="p2" :max="100" color="done" />
          </div>
          
          <div class="flex flex-col gap-1 w-full">
            <div class="flex justify-between text-[11px] font-medium"><span>Bugs</span><span>{{ p3 }}%</span></div>
            <ProgressBar :value="p3" :max="100" color="red" />
          </div>
          
        </div>
      </div>

      <!-- Card 7: Kanban Card -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(6) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Kanban Card</div>
        <div class="comp-preview-light !p-2 !bg-[#f1f5f9]">
          <KanbanCard 
            id="task-1"
            title="Redesign landing page"
            tag="Design"
            tagColor="blue"
            assignee="Syilla"
            assigneeAvatar="https://i.pravatar.cc/150?u=9"
          />
        </div>
      </div>

      <!-- Card 8: Data Table -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(7) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Data Table</div>
        <div class="comp-preview-light !p-0 overflow-hidden h-[130px]">
          <DataTable :columns="tableColumns" :data="tableData" size="sm" />
        </div>
      </div>

      <!-- Card 9: Modal Preview -->
      <div class="reveal-item p-5 rounded-[var(--radius-lg)] bg-[var(--lp-card)] border border-[var(--lp-border)]" :class="{ 'visible': visibleIndices.has(8) }">
        <div class="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--lp-text-3)] mb-4">Modal</div>
        <div class="comp-preview-light flex items-center justify-center !bg-[#f1f5f9] h-[130px] p-2">
          
          <Card class="w-full h-full flex flex-col shadow-lg border border-[var(--color-border-default)]">
            <div class="flex justify-between items-center px-3 py-2 border-b border-[var(--color-border-default)]">
              <span class="text-[11px] font-bold">Confirm Action</span>
              <X class="w-3 h-3 text-[var(--color-text-secondary)]" />
            </div>
            <div class="p-3 text-[10px] text-[var(--color-text-secondary)] flex-1">
              Are you sure you want to proceed?
            </div>
            <div class="px-3 py-2 border-t border-[var(--color-border-default)] flex justify-end gap-2 bg-[var(--color-surface-raised)]">
              <div class="text-[9px] font-medium px-2 py-1 bg-white border border-[var(--color-border-default)] rounded">Cancel</div>
              <div class="text-[9px] font-medium px-2 py-1 bg-[var(--color-primary)] text-white rounded">Confirm</div>
            </div>
          </Card>
          
        </div>
      </div>

    </div>
  </section>
</template>

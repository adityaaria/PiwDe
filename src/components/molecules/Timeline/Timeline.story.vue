<script setup lang="ts">
import { ref } from 'vue'
import { CheckCircle, Clock, AlertCircle, Wrench } from 'lucide-vue-next'
import Timeline from './Timeline.vue'
import TimelineItem from './TimelineItem.vue'

const title = ref('Scheduled Maintenance Completed')
const timestamp = ref('Today, 10:30 AM')
const color = ref<'default' | 'success' | 'warning' | 'error'>('success')
const content = ref('Replaced hydraulic fluid and checked tire pressure. All systems normal.')
</script>

<template>
  <Story title="Molecules/Timeline" icon="lucide:git-commit">
    <Variant title="Playground">
      <div class="p-6 max-w-md bg-white rounded-lg border border-[var(--color-border)]">
        <Timeline>
          <TimelineItem 
            :title="title" 
            :timestamp="timestamp" 
            :icon="color === 'success' ? CheckCircle : color === 'warning' ? AlertCircle : color === 'error' ? Wrench : undefined" 
            :color="color"
          >
            {{ content }}
          </TimelineItem>
          
          <TimelineItem 
            title="Initial Deployment" 
            timestamp="Jan 5, 2025"
          >
            Asset registered in system.
          </TimelineItem>
        </Timeline>
      </div>
      <template #controls>
        <HstText v-model="title" title="Title" />
        <HstText v-model="timestamp" title="Timestamp" />
        <HstText v-model="content" title="Content" />
        <HstSelect v-model="color" title="Color" :options="['default', 'success', 'warning', 'error']" />
      </template>
    </Variant>
    
    <Variant title="Asset Maintenance History">
      <div class="p-6 max-w-md bg-white rounded-lg border border-[var(--color-border)]">
        <h3 class="text-lg font-semibold mb-6">Service History: Forklift A-12</h3>
        
        <Timeline>
          <TimelineItem 
            title="Scheduled Maintenance Completed" 
            timestamp="Today, 10:30 AM" 
            :icon="CheckCircle" 
            color="success"
          >
            Replaced hydraulic fluid and checked tire pressure. All systems normal.
            <div class="mt-2 flex gap-2">
              <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-800">Oil Change</span>
              <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-800">Inspection</span>
            </div>
          </TimelineItem>
          
          <TimelineItem 
            title="Reported Issue: Steering stiff" 
            timestamp="Yesterday, 2:15 PM" 
            :icon="AlertCircle" 
            color="warning"
          >
            Operator reported steering wheel resistance when turning left under heavy load.
          </TimelineItem>
          
          <TimelineItem 
            title="Emergency Repair" 
            timestamp="Oct 12, 2025" 
            :icon="Wrench" 
            color="error"
          >
            Replaced broken steering column bearing.
          </TimelineItem>
          
          <TimelineItem 
            title="Initial Deployment" 
            timestamp="Jan 5, 2025"
          >
            Asset registered in system and assigned to Warehouse Zone C.
          </TimelineItem>
        </Timeline>
      </div>
    </Variant>

  </Story>
</template>

<docs lang="md">
# Timeline

The `Timeline` component displays a list of events in chronological order. It acts as a wrapper for `TimelineItem` components.

## TimelineItem Props
- **title** (`string`): The heading of the event.
- **timestamp** (`string`): The date or time string.
- **color** (`'default' | 'success' | 'warning' | 'error'`, optional): Changes the color of the dot/icon.
- **icon** (`Component`, optional): A Vue component (e.g., Lucide icon) to override the default dot.
</docs>

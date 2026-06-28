<script setup lang="ts">
import { reactive } from 'vue'
import StatCard from './StatCard.vue'

const state = reactive({
  title: 'Total Revenue',
  value: '$124,563.00',
  trend: 'up' as 'up' | 'down' | 'none',
  trendValue: '12.5%'
})
</script>

<template>
  <Story title="Organisms/StatCard" :layout="{ type: 'grid', width: 300 }">
    <Variant title="Playground">
      <div class="p-6 bg-[var(--color-surface-page)] rounded-md min-h-[160px]">
        <StatCard
          :title="state.title"
          :value="state.value"
          :trend="state.trend !== 'none' ? state.trend : undefined"
          :trend-value="state.trend !== 'none' ? state.trendValue : undefined"
        />
      </div>
      
      <template #controls>
        <HstText v-model="state.title" title="Title" />
        <HstText v-model="state.value" title="Value" />
        <HstSelect v-model="state.trend" title="Trend" :options="['up', 'down', 'none']" />
        <HstText v-model="state.trendValue" title="Trend Value" />
      </template>
    </Variant>

    <Variant title="Positive Trend">
      <div class="p-6 bg-[var(--color-surface-page)] rounded-md">
        <StatCard
          title="Total Revenue"
          value="$124,563.00"
          trend="up"
          trend-value="12.5%"
        />
      </div>
    </Variant>
    <Variant title="Negative Trend">
      <div class="p-6 bg-[var(--color-surface-page)] rounded-md">
        <StatCard
          title="Active Issues"
          value="42"
          trend="down"
          trend-value="4.2%"
        />
      </div>
    </Variant>
    <Variant title="No Trend">
      <div class="p-6 bg-[var(--color-surface-page)] rounded-md">
        <StatCard
          title="Total Users"
          value="1,204"
        />
      </div>
    </Variant>
  </Story>
</template>

<docs lang="md">
# StatCard

A focused component for displaying key metrics or statistics at a glance.

## Features
- Prominent value display
- Optional trend indicator (up/down/none)
- Automatic coloring for positive/negative trends
- Consistent padding and minimal layout

## Key Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | Required | The label for the statistic. |
| `value` | `string \| number` | Required | The main metric value. |
| `trend` | `'up' \| 'down'` | `undefined` | Direction of the trend. |
| `trendValue` | `string \| number` | `undefined` | The amount or percentage of the trend. |
</docs>

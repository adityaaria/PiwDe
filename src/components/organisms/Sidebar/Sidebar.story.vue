<script setup lang="ts">
import { ref, reactive, shallowRef } from 'vue'
import { Home, CheckSquare, Inbox, Compass, Clock, Star } from 'lucide-vue-next'
import Sidebar from './Sidebar.vue'
import { logEvent } from 'histoire/client'

const railItems = [
  { id: 'home', icon: shallowRef(Home), label: 'Home' },
  { id: 'inbox', icon: shallowRef(Inbox), label: 'Inbox' },
  { id: 'issues', icon: shallowRef(CheckSquare), label: 'My Issues' },
  { id: 'views', icon: shallowRef(Compass), label: 'Views' },
]

const panelSections = [
  {
    title: 'Your views',
    items: [
      { id: 'inbox-view', label: 'Inbox', icon: shallowRef(Inbox), badge: 3 },
      { id: 'my-issues', label: 'My Issues', icon: shallowRef(CheckSquare) },
      { id: 'recently-viewed', label: 'Recently Viewed', icon: shallowRef(Clock) },
    ]
  },
  {
    title: 'Favorites',
    items: [
      { id: 'fav-1', label: 'Design System', icon: shallowRef(Star) },
      { id: 'fav-2', label: 'Marketing Q3', icon: shallowRef(Star) },
    ]
  }
]

const workspaces = [
  { id: 'ws-1', name: 'Design System' },
  { id: 'ws-2', name: 'Marketing App' },
  { id: 'ws-3', name: 'Backend Services' },
]

const state = reactive({
  activeRailId: 'home',
  activePanelItemId: 'my-issues',
  searchQuery: '',
  userName: 'Syilla Eltania',
  workspaceName: 'Acme Corp',
  planName: 'Enterprise Plan',
  hidePanel: false
})
</script>

<template>
  <Story title="Organisms/Sidebar" :layout="{ type: 'single', iframe: true }">
    <Variant title="Playground">
      <Sidebar
        :rail-items="railItems"
        v-model:active-rail-id="state.activeRailId"
        :user="{ name: state.userName }"
        :workspace-name="state.workspaceName"
        :plan-name="state.planName"
        v-model:search-query="state.searchQuery"
        :panel-sections="state.hidePanel ? [] : panelSections"
        :workspaces="workspaces"
        v-model:active-panel-item-id="state.activePanelItemId"
        @update:activeRailId="logEvent('activeRailId', $event)"
        @update:activePanelItemId="logEvent('activePanelItemId', $event)"
      >
        <div class="p-8">
          <h1 class="text-2xl font-semibold mb-4 text-[var(--color-text-primary)]">Dashboard content</h1>
          <p class="text-[var(--color-text-secondary)]">Search query: {{ state.searchQuery }}</p>
          <p class="text-[var(--color-text-secondary)]">Active Rail ID: {{ state.activeRailId }}</p>
          <p class="text-[var(--color-text-secondary)]">Active Panel Item ID: {{ state.activePanelItemId }}</p>
        </div>
      </Sidebar>

      <template #controls>
        <HstText v-model="state.userName" title="User Name" />
        <HstText v-model="state.workspaceName" title="Workspace Name" />
        <HstText v-model="state.planName" title="Plan Name" />
        <HstCheckbox v-model="state.hidePanel" title="Hide Panel Sections" />
      </template>
    </Variant>
  </Story>
</template>

<docs lang="md">
# Sidebar

A comprehensive navigation sidebar component consisting of a slim rail and an expandable panel.

## Features
- Two-tier navigation (Rail + Panel)
- Workspace selector dropdown
- Search input
- User profile footer
- Expandable panel sections with nested items
- Badges on navigation items

## Key Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `railItems` | `RailItem[]` | Required | Items for the far-left slim rail. |
| `activeRailId` | `string` | `undefined` | V-model for active rail item. |
| `panelSections` | `PanelSection[]` | `[]` | Sections in the expanded panel. |
| `activePanelItemId` | `string` | `undefined` | V-model for active panel item. |
| `user` | `{ name: string, src?: string }` | `undefined` | User data for footer. |
| `workspaceName` | `string` | Required | Current workspace name. |
| `searchQuery` | `string` | `''` | V-model for search input. |
</docs>

import type { RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'LandingPage',
    component: () => import('../src/pages/LandingPage.vue'),
  },
  {
    path: '/foundations/colors',
    name: 'ColorSystem',
    component: () => import('./foundations/ColorSystem.vue'),
  },
  {
    path: '/foundations/typography',
    name: 'Typography',
    component: () => import('./foundations/Typography.vue'),
  },
  {
    path: '/foundations/spacing',
    name: 'Spacing',
    component: () => import('./foundations/Spacing.vue'),
  },
]

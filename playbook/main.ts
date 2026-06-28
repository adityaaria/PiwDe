import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import PlaybookApp from './PlaybookApp.vue'
import { routes } from './router'
import '../src/styles/base.css'

const router = createRouter({
  history: createWebHistory(),
  routes,
})

const app = createApp(PlaybookApp)
app.use(createPinia())
app.use(router)
app.mount('#app')

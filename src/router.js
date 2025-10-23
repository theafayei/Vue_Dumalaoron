import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import BookingsView from './views/BookingsView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/bookings', component: BookingsView }
]

export default createRouter({
  history: createWebHistory(),
  routes
})

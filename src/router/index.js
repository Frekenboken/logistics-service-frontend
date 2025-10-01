import { createRouter, createWebHistory } from 'vue-router'

// импортируем страницы
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Register from '../pages/Register.vue'

// список маршрутов
const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
]

// создаём роутер
const router = createRouter({
  history: createWebHistory(), // режим "истории", чтобы в адресе был /login
  routes,
})

export default router
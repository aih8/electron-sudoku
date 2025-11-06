import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '@renderer/views/Home/Home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/Login',
    name: 'Login',
    // 路由级代码分割，懒加载About组件
    component: () => import('@renderer/views/Login/Login.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes // (缩写) 相当于 routes: routes
})

export default router

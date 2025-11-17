import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Index',
    component: () => import('../views/Index.vue'),
    meta: {
      title: '首页'
    }
  },
  {
    path: '/three-demo',
    name: 'ThreeDemo',
    component: () => import('../views/ThreeDemo.vue'),
    meta: {
      title: 'Three.js 演示'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  if (to.meta.title) {
    document.title = `${to.meta.title} - Vue3 + Element Plus + Three.js`
  }
  next()
})

export default router


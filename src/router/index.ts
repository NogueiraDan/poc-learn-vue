import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/routing',
      name: 'routing',
      component: () => import('../views/RoutingView.vue'),
      children: [
        {
          path: '',
          name: 'routing-home',
          component: () => import('../views/routing/RoutingHome.vue'),
        },
        {
          path: 'users',
          name: 'users',
          component: () => import('../views/routing/UsersView.vue'),
        },
        {
          path: 'users/:id',
          name: 'user-detail',
          component: () => import('../views/routing/UserDetailView.vue'),
          props: true,
        },
        {
          path: 'products',
          name: 'products',
          component: () => import('../views/routing/ProductsView.vue'),
        },
        {
          path: 'admin',
          name: 'admin',
          component: () => import('../views/routing/AdminView.vue'),
          beforeEnter: (to, from, next) => {
            const isAdmin = localStorage.getItem('isAdmin') === 'true'
            if (isAdmin) {
              next()
            } else {
              alert('Acesso negado! Esta é uma área restrita.')
              next('/routing')
            }
          },
        },
        {
          path: 'lazy',
          name: 'lazy-component',
          component: () => import('../views/routing/LazyComponentView.vue'),
        },
      ],
    },
    {
      path: '/pinia',
      name: 'pinia',
      component: () => import('@/views/PiniaView.vue'),
    },
    {
      path: '/composables',
      name: 'composables',
      component: () => import('@/views/ComposablesView.vue'),
    },
    {
      path: '/forms',
      name: 'forms',
      component: () => import('@/views/FormsView.vue'),
    },
    {
      path: '/communication',
      name: 'communication',
      component: () => import('@/views/CommunicationView.vue'),
    },
    {
      path: '/performance',
      name: 'performance',
      component: () => import('@/views/PerformanceView.vue'),
    },
  ],
})

export default router

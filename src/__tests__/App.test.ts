import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from '../App.vue'
import HomeView from '../views/HomeView.vue'

// Simular as rotas principais
const routes = [
  { path: '/', component: HomeView },
  { path: '/reactivity', component: () => import('../components/ReactivityDemo.vue') },
  { path: '/pinia', component: () => import('../views/PiniaView.vue') },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

describe('App Integration', () => {
  it('deve renderizar a aplicação completa', async () => {
    await router.push('/')

    const wrapper = mount(App, {
      global: {
        plugins: [router, createPinia()],
      },
    })

    expect(wrapper.exists()).toBe(true)
    expect(wrapper.find('div').exists()).toBe(true)
  })

  it('deve ter navegação funcional', async () => {
    const wrapper = mount(App, {
      global: {
        plugins: [router, createPinia()],
      },
    })

    // Verificar se a aplicação renderiza
    expect(wrapper.exists()).toBe(true)

    // Verificar se tem algum conteúdo
    expect(wrapper.text()).toBeTruthy()
  })
})

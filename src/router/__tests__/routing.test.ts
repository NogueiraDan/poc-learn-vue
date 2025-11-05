import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from '../../App.vue'
import HomeView from '../../views/HomeView.vue'
import ReactivityDemo from '../../components/ReactivityDemo.vue'

// Criar router de teste
const routes = [
  { path: '/', component: HomeView },
  { path: '/reactivity', component: ReactivityDemo },
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

describe('Routing Integration', () => {
  it('deve navegar para página inicial', async () => {
    await router.push('/')

    const wrapper = mount(App, {
      global: {
        plugins: [router],
      },
    })

    expect(wrapper.exists()).toBe(true)
  })

  it('deve renderizar HomeView na rota raiz', async () => {
    await router.push('/')

    const wrapper = mount(HomeView, {
      global: {
        plugins: [router],
      },
    })

    expect(wrapper.exists()).toBe(true)
    expect(wrapper.find('h1').text()).toContain('POC Vue 3')
  })

  it('deve ter links de navegação', async () => {
    await router.push('/')

    const wrapper = mount(HomeView, {
      global: {
        plugins: [router],
      },
    })

    // Verificar se há links de navegação
    const links = wrapper.findAll('router-link, a')
    expect(links.length).toBeGreaterThan(0)
  })
})

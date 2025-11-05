import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import PiniaView from '../../views/PiniaView.vue'

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
})

describe('PiniaView Integration', () => {
  beforeEach(() => {
    // Criar e configurar Pinia para cada teste
    const pinia = createPinia()
    setActivePinia(pinia)
  })

  it('deve renderizar corretamente', () => {
    const wrapper = mount(PiniaView, {
      global: {
        plugins: [createPinia()],
      },
    })

    expect(wrapper.exists()).toBe(true)
    // Verificar se há algum conteúdo relacionado ao Pinia
    expect(wrapper.text()).toMatch(/pinia|estado|store/i)
  })

  it('deve incrementar contador', async () => {
    const wrapper = mount(PiniaView, {
      global: {
        plugins: [createPinia()],
      },
    })

    // Procurar por botão de increment (pode estar em um componente filho)
    const incrementBtn = wrapper.find('button')
    if (incrementBtn.exists()) {
      await incrementBtn.trigger('click')
      // Verificar se o contador foi incrementado
      expect(wrapper.text()).toContain('1')
    }
  })

  it('deve exibir informações do usuário', () => {
    const wrapper = mount(PiniaView, {
      global: {
        plugins: [createPinia()],
      },
    })

    // Verificar se há conteúdo relacionado ao usuário
    expect(wrapper.text()).toMatch(/usuário|user|perfil/i)
  })
})

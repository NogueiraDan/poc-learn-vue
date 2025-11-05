import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import ReactivityDemo from '../ReactivityDemo.vue'

describe('ReactivityDemo', () => {
  it('deve renderizar corretamente', () => {
    const wrapper = mount(ReactivityDemo)

    expect(wrapper.find('h3').text()).toBe('⚡ Sistema de Reatividade do Vue')
    expect(wrapper.find('.reactivity-demo').exists()).toBe(true)
  })

  it('deve inicializar com valores padrão', () => {
    const wrapper = mount(ReactivityDemo)

    // Verificar valores iniciais nos displays
    expect(wrapper.find('[data-testid="ref-count-display"]').text()).toContain('0')
    expect(wrapper.find('[data-testid="reactive-user-name"]').text()).toContain('João')
    expect(wrapper.find('[data-testid="reactive-user-age"]').text()).toContain('25')
  })

  it('deve incrementar contador ref quando botão é clicado', async () => {
    const wrapper = mount(ReactivityDemo)

    const incrementBtn = wrapper.find('[data-testid="increment-ref-btn"]')
    const countDisplay = wrapper.find('[data-testid="ref-count-display"]')

    // Estado inicial
    expect(countDisplay.text()).toContain('0')

    // Clique no botão
    await incrementBtn.trigger('click')
    await nextTick()

    // Verificar se incrementou
    expect(countDisplay.text()).toContain('1')

    // Mais um clique
    await incrementBtn.trigger('click')
    await nextTick()

    expect(countDisplay.text()).toContain('2')
  })

  it('deve decrementar contador ref quando botão é clicado', async () => {
    const wrapper = mount(ReactivityDemo)

    const incrementBtn = wrapper.find('[data-testid="increment-ref-btn"]')
    const decrementBtn = wrapper.find('[data-testid="decrement-ref-btn"]')
    const countDisplay = wrapper.find('[data-testid="ref-count-display"]')

    // Incrementar primeiro para ter valor positivo
    await incrementBtn.trigger('click')
    await nextTick()
    expect(countDisplay.text()).toContain('1')

    // Decrementar
    await decrementBtn.trigger('click')
    await nextTick()
    expect(countDisplay.text()).toContain('0')
  })

  it('deve resetar contador ref quando botão reset é clicado', async () => {
    const wrapper = mount(ReactivityDemo)

    const incrementBtn = wrapper.find('[data-testid="increment-ref-btn"]')
    const resetBtn = wrapper.find('[data-testid="reset-ref-btn"]')
    const countDisplay = wrapper.find('[data-testid="ref-count-display"]')

    // Incrementar várias vezes
    await incrementBtn.trigger('click')
    await incrementBtn.trigger('click')
    await incrementBtn.trigger('click')
    await nextTick()

    expect(countDisplay.text()).toContain('3')

    // Resetar
    await resetBtn.trigger('click')
    await nextTick()

    expect(countDisplay.text()).toContain('0')
  })

  it('deve atualizar objeto reativo quando campos são alterados', async () => {
    const wrapper = mount(ReactivityDemo)

    const nameInput = wrapper.find('[data-testid="reactive-name-input"]')
    const ageInput = wrapper.find('[data-testid="reactive-age-input"]')
    const nameDisplay = wrapper.find('[data-testid="reactive-user-name"]')
    const ageDisplay = wrapper.find('[data-testid="reactive-user-age"]')

    // Alterar nome
    await nameInput.setValue('Maria')
    await nextTick()

    expect(nameDisplay.text()).toContain('Maria')

    // Alterar idade
    await ageInput.setValue('30')
    await nextTick()

    expect(ageDisplay.text()).toContain('30')
  })

  it('deve calcular valor computed corretamente', async () => {
    const wrapper = mount(ReactivityDemo)

    const nameInput = wrapper.find('[data-testid="reactive-name-input"]')
    const ageInput = wrapper.find('[data-testid="reactive-age-input"]')
    const computedDisplay = wrapper.find('[data-testid="computed-display"]')

    // Alterar dados para testar computed
    await nameInput.setValue('Ana')
    await ageInput.setValue('18')
    await nextTick()

    // Verificar se o computed foi atualizado
    const computedText = computedDisplay.text()
    expect(computedText).toContain('Ana')
    expect(computedText).toContain('18')
    expect(computedText).toContain('adulto') // Se idade >= 18
  })

  it('deve exibir categoria de idade correta no computed', async () => {
    const wrapper = mount(ReactivityDemo)

    const ageInput = wrapper.find('[data-testid="reactive-age-input"]')
    const computedDisplay = wrapper.find('[data-testid="computed-display"]')

    // Testar menor de idade
    await ageInput.setValue('16')
    await nextTick()

    expect(computedDisplay.text()).toContain('menor')

    // Testar adulto
    await ageInput.setValue('25')
    await nextTick()

    expect(computedDisplay.text()).toContain('adulto')

    // Testar idoso
    await ageInput.setValue('70')
    await nextTick()

    expect(computedDisplay.text()).toContain('idoso')
  })

  it('deve atualizar contador de renderizações', async () => {
    const wrapper = mount(ReactivityDemo)

    const incrementBtn = wrapper.find('[data-testid="increment-ref-btn"]')
    const renderCountDisplay = wrapper.find('[data-testid="render-count"]')

    // Valor inicial de renderização (começa em 0)
    const initialCount = parseInt(renderCountDisplay.text().match(/\d+/)?.[0] || '0')
    expect(initialCount).toBe(0)

    // Trigger mudança para causar re-render
    await incrementBtn.trigger('click')
    await nextTick()

    const newCount = parseInt(renderCountDisplay.text().match(/\d+/)?.[0] || '0')
    expect(newCount).toBe(1) // Deve ter incrementado
  })

  it('deve mostrar informações de debug quando habilitado', async () => {
    const wrapper = mount(ReactivityDemo)

    const debugToggle = wrapper.find('[data-testid="debug-toggle"]')

    // Debug deve estar desabilitado inicialmente
    expect(wrapper.find('.debug-info').exists()).toBe(false)

    // Habilitar debug
    await debugToggle.trigger('click')
    await nextTick()

    // Debug info deve aparecer
    expect(wrapper.find('.debug-info').exists()).toBe(true)
    expect(wrapper.find('.debug-info').text()).toContain('Debug')
  })

  it('deve ter estrutura HTML correta', () => {
    const wrapper = mount(ReactivityDemo)

    // Verificar seções principais
    expect(wrapper.find('.ref-section').exists()).toBe(true)
    expect(wrapper.find('.reactive-section').exists()).toBe(true)
    expect(wrapper.find('.computed-section').exists()).toBe(true)

    // Verificar botões de controle
    expect(wrapper.find('[data-testid="increment-ref-btn"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="decrement-ref-btn"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="reset-ref-btn"]').exists()).toBe(true)

    // Verificar inputs
    expect(wrapper.find('[data-testid="reactive-name-input"]').exists()).toBe(true)
    expect(wrapper.find('[data-testid="reactive-age-input"]').exists()).toBe(true)
  })

  it('deve aplicar classes CSS corretamente', () => {
    const wrapper = mount(ReactivityDemo)

    // Verificar classes principais
    expect(wrapper.find('.reactivity-demo').exists()).toBe(true)
    expect(wrapper.find('.demo-section').exists()).toBe(true)

    // Verificar se tem pelo menos algumas classes de estilo
    const mainContainer = wrapper.find('.reactivity-demo')
    expect(mainContainer.classes()).toContain('reactivity-demo')
  })

  it('deve responder a mudanças rápidas consecutivas', async () => {
    const wrapper = mount(ReactivityDemo)

    const incrementBtn = wrapper.find('[data-testid="increment-ref-btn"]')
    const countDisplay = wrapper.find('[data-testid="ref-count-display"]')

    // Múltiplos cliques rápidos
    for (let i = 0; i < 5; i++) {
      await incrementBtn.trigger('click')
    }
    await nextTick()

    expect(countDisplay.text()).toContain('5')
  })

  it('deve manter reatividade após reset', async () => {
    const wrapper = mount(ReactivityDemo)

    const incrementBtn = wrapper.find('[data-testid="increment-ref-btn"]')
    const resetBtn = wrapper.find('[data-testid="reset-ref-btn"]')
    const countDisplay = wrapper.find('[data-testid="ref-count-display"]')

    // Incrementar, resetar, incrementar novamente
    await incrementBtn.trigger('click')
    await nextTick()
    expect(countDisplay.text()).toContain('1')

    await resetBtn.trigger('click')
    await nextTick()
    expect(countDisplay.text()).toContain('0')

    await incrementBtn.trigger('click')
    await nextTick()
    expect(countDisplay.text()).toContain('1')
  })
})

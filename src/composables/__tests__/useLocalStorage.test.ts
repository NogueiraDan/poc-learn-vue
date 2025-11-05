import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useLocalStorage } from '../useLocalStorage'

// Mock do localStorage
const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

describe('useLocalStorage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve criar uma instância funcional', () => {
    localStorageMock.getItem.mockReturnValue(null)

    const [value, setValue, removeValue] = useLocalStorage('test-key', 'default-value')

    expect(value).toBeDefined()
    expect(setValue).toBeDefined()
    expect(removeValue).toBeDefined()
  })

  it('deve inicializar com valor padrão quando localStorage está vazio', () => {
    localStorageMock.getItem.mockReturnValue(null)

    const [value] = useLocalStorage('test-key', 'default-value')

    expect(value.value).toBe('default-value')
    expect(localStorageMock.getItem).toHaveBeenCalledWith('test-key')
  })

  it('deve permitir atualizar valor', () => {
    localStorageMock.getItem.mockReturnValue(null)

    const [value, setValue] = useLocalStorage('test-key', 'default')
    setValue('new-value')

    expect(value.value).toBe('new-value')
  })

  it('deve trabalhar com objetos', () => {
    const defaultUser = { name: 'João', age: 25 }
    localStorageMock.getItem.mockReturnValue('{"name":"Maria","age":30}')

    const [user] = useLocalStorage('user', defaultUser)

    expect(user.value).toEqual({ name: 'Maria', age: 30 })
  })

  it('deve tratar erros graciosamente', () => {
    localStorageMock.getItem.mockReturnValue('invalid-json')

    const [value] = useLocalStorage('test-key', 'default')

    expect(value.value).toBe('default')
  })
})

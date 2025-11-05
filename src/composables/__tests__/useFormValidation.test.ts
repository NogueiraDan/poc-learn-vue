import { describe, it, expect } from 'vitest'
import { useFormValidation, validationRules } from '../useFormValidation'

describe('useFormValidation', () => {
  it('should create a validation composable with default values', () => {
    const validation = useFormValidation()

    expect(validation.isValid.value).toBe(true)
    expect(validation.errors.value).toEqual({})
    expect(typeof validation.registerField).toBe('function')
    expect(typeof validation.validateField).toBe('function')
    expect(typeof validation.validate).toBe('function')
    expect(typeof validation.reset).toBe('function')
  })

  it('should register field correctly', () => {
    const validation = useFormValidation()

    const emailField = validation.registerField('email', 'test@example.com')

    expect(emailField.value.value).toBe('test@example.com')
    expect(emailField.error.value).toBe('')
    expect(emailField.isValid.value).toBe(true)
  })

  it('should handle valid email validation', () => {
    const validation = useFormValidation()

    const emailField = validation.registerField('email', 'test@example.com', [
      validationRules.email(),
    ])

    const isValid = emailField.validate()

    expect(isValid).toBe(true)
    expect(emailField.error.value).toBe('')
  })

  it('should handle invalid email validation', () => {
    const validation = useFormValidation()

    const emailField = validation.registerField('email', 'invalid-email', [validationRules.email()])

    const isValid = emailField.validate()

    expect(isValid).toBe(false)
    expect(emailField.error.value).toBe('Email inválido')
  })

  it('should reset form correctly', () => {
    const validation = useFormValidation()

    const emailField = validation.registerField('email', '', [validationRules.required()])

    // Trigger validation error
    emailField.validate()
    expect(emailField.error.value).toBe('Este campo é obrigatório')

    // Reset should clear errors
    validation.reset()
    expect(emailField.error.value).toBe('')
    expect(emailField.value.value).toBe('')
  })
})

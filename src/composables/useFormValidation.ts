import { ref, computed, type Ref } from 'vue'

// Tipos para validação
type ValidationRule<T = unknown> = {
  message: string
  validator: (value: T) => boolean
}

type FieldValidation<T = unknown> = {
  value: Ref<T>
  rules: ValidationRule<T>[]
  error: Ref<string>
  isValid: Ref<boolean>
  validate: () => boolean
  reset: () => void
}

type FormValidation = {
  fields: Record<string, FieldValidation>
  isValid: Ref<boolean>
  errors: Ref<Record<string, string>>
  validate: () => boolean
  validateField: (fieldName: string) => boolean
  reset: () => void
  getFieldError: (fieldName: string) => string
  setFieldValue: (fieldName: string, value: unknown) => void
  registerField: <T>(
    name: string,
    initialValue?: T,
    rules?: ValidationRule<T>[],
  ) => FieldValidation<T>
}

/**
 * Composable para validação de formulários
 * Equivalente a usar libraries como Formik/react-hook-form no React
 */
export function useFormValidation(): FormValidation {
  const fields = ref<Record<string, FieldValidation>>({})

  // Computed para verificar se todo o form é válido
  const isValid = computed(() => {
    return Object.values(fields.value).every((field) => field.isValid.value)
  })

  // Computed para obter todos os erros
  const errors = computed(() => {
    const allErrors: Record<string, string> = {}
    Object.entries(fields.value).forEach(([name, field]) => {
      if (field.error.value) {
        allErrors[name] = field.error.value
      }
    })
    return allErrors
  })

  // Função para registrar um campo
  const registerField = <T>(
    name: string,
    initialValue: T = '' as T,
    rules: ValidationRule<T>[] = [],
  ) => {
    const value = ref(initialValue) as Ref<T>
    const error = ref('')

    const fieldIsValid = computed(() => !error.value)

    const validate = () => {
      error.value = ''

      for (const rule of rules) {
        if (!rule.validator(value.value)) {
          error.value = rule.message
          return false
        }
      }
      return true
    }

    const reset = () => {
      value.value = initialValue
      error.value = ''
    }

    const field: FieldValidation<T> = {
      value,
      rules,
      error,
      isValid: fieldIsValid,
      validate,
      reset,
    }

    fields.value[name] = field
    return field
  }

  // Função para validar todo o formulário
  const validate = () => {
    let isFormValid = true
    Object.values(fields.value).forEach((field) => {
      if (!field.validate()) {
        isFormValid = false
      }
    })
    return isFormValid
  }

  // Função para validar um campo específico
  const validateField = (fieldName: string) => {
    const field = fields.value[fieldName]
    return field ? field.validate() : false
  }

  // Função para resetar todo o formulário
  const reset = () => {
    Object.values(fields.value).forEach((field) => field.reset())
  }

  // Função para obter erro de um campo
  const getFieldError = (fieldName: string) => {
    return fields.value[fieldName]?.error.value || ''
  }

  // Função para definir valor de um campo
  const setFieldValue = (fieldName: string, value: unknown) => {
    const field = fields.value[fieldName]
    if (field) {
      field.value.value = value
    }
  }

  return {
    fields: fields.value,
    isValid,
    errors,
    validate,
    validateField,
    reset,
    getFieldError,
    setFieldValue,
    registerField,
  }
}

// Regras de validação comuns
export const validationRules = {
  required: (message = 'Este campo é obrigatório'): ValidationRule => ({
    message,
    validator: (value: unknown) => {
      if (typeof value === 'string') return value.trim().length > 0
      if (Array.isArray(value)) return value.length > 0
      return value !== null && value !== undefined && value !== ''
    },
  }),

  minLength: (min: number, message?: string): ValidationRule<string> => ({
    message: message || `Deve ter pelo menos ${min} caracteres`,
    validator: (value: string) => !value || value.length >= min,
  }),

  maxLength: (max: number, message?: string): ValidationRule<string> => ({
    message: message || `Deve ter no máximo ${max} caracteres`,
    validator: (value: string) => !value || value.length <= max,
  }),

  email: (message = 'Email inválido'): ValidationRule<string> => ({
    message,
    validator: (value: string) => {
      if (!value) return true
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      return emailRegex.test(value)
    },
  }),

  pattern: (regex: RegExp, message: string): ValidationRule<string> => ({
    message,
    validator: (value: string) => !value || regex.test(value),
  }),

  min: (min: number, message?: string): ValidationRule<number> => ({
    message: message || `Deve ser pelo menos ${min}`,
    validator: (value: number) => value === null || value === undefined || value >= min,
  }),

  max: (max: number, message?: string): ValidationRule<number> => ({
    message: message || `Deve ser no máximo ${max}`,
    validator: (value: number) => value === null || value === undefined || value <= max,
  }),

  sameAs: <T>(otherValue: Ref<T>, message = 'Os valores devem ser iguais'): ValidationRule<T> => ({
    message,
    validator: (value: T) => value === otherValue.value,
  }),

  custom: <T>(validator: (value: T) => boolean, message: string): ValidationRule<T> => ({
    message,
    validator,
  }),
}

// Composable simplificado para um campo individual
export function useField<T = string>(initialValue: T, rules: ValidationRule<T>[] = []) {
  const value = ref(initialValue) as Ref<T>
  const error = ref('')
  const touched = ref(false)

  const isValid = computed(() => !error.value)
  const showError = computed(() => touched.value && !!error.value)

  const validate = () => {
    error.value = ''

    for (const rule of rules) {
      if (!rule.validator(value.value)) {
        error.value = rule.message
        return false
      }
    }
    return true
  }

  const reset = () => {
    value.value = initialValue
    error.value = ''
    touched.value = false
  }

  const blur = () => {
    touched.value = true
    validate()
  }

  const input = (newValue: T) => {
    value.value = newValue
    if (touched.value) {
      validate()
    }
  }

  return {
    value,
    error,
    touched,
    isValid,
    showError,
    validate,
    reset,
    blur,
    input,
  }
}

<template>
  <div class="forms-demo">
    <h1>📝 Forms e Validação</h1>
    <p class="subtitle">
      Demonstração de <strong>forms Vue</strong> com validação reativa - equivalente ao
      Formik/react-hook-form do React
    </p>

    <div class="forms-container">
      <!-- Form Simples com useField -->
      <section class="form-section">
        <h2>🎯 Form Simples (useField)</h2>
        <div class="form-box">
          <form @submit.prevent="handleSimpleSubmit" class="simple-form">
            <div class="field-group">
              <label for="simple-name">Nome:</label>
              <input
                id="simple-name"
                v-model="name.value.value"
                @blur="name.blur"
                type="text"
                :class="{ error: name.showError.value }"
                placeholder="Digite seu nome"
              />
              <span v-if="name.showError.value" class="error-message">
                {{ name.error.value }}
              </span>
            </div>

            <div class="field-group">
              <label for="simple-email">Email:</label>
              <input
                id="simple-email"
                v-model="email.value.value"
                @blur="email.blur"
                type="email"
                :class="{ error: email.showError.value }"
                placeholder="seu@email.com"
              />
              <span v-if="email.showError.value" class="error-message">
                {{ email.error.value }}
              </span>
            </div>

            <div class="form-actions">
              <button type="submit" :disabled="!isSimpleFormValid">Enviar Form Simples</button>
              <button type="button" @click="resetSimpleForm">Resetar</button>
            </div>

            <div v-if="simpleFormSubmitted" class="success-message">
              ✅ Form simples enviado com sucesso!
            </div>
          </form>
        </div>
      </section>

      <!-- Form Completo com Vários Tipos -->
      <section class="form-section">
        <h2>🏗️ Form Completo</h2>
        <div class="form-box">
          <form @submit.prevent="handleCompleteSubmit" class="complete-form">
            <!-- Dados Pessoais -->
            <fieldset>
              <legend>👤 Dados Pessoais</legend>

              <div class="field-group">
                <label for="fullName">Nome Completo:</label>
                <input
                  id="fullName"
                  v-model="fullName.value.value"
                  @blur="fullName.blur"
                  type="text"
                  :class="{ error: fullName.showError.value }"
                  placeholder="Seu nome completo"
                />
                <span v-if="fullName.showError.value" class="error-message">
                  {{ fullName.error.value }}
                </span>
              </div>

              <div class="field-group">
                <label for="birthDate">Data de Nascimento:</label>
                <input
                  id="birthDate"
                  v-model="birthDate.value.value"
                  @blur="birthDate.blur"
                  type="date"
                  :class="{ error: birthDate.showError.value }"
                />
                <span v-if="birthDate.showError.value" class="error-message">
                  {{ birthDate.error.value }}
                </span>
              </div>

              <div class="field-group">
                <label for="age">Idade:</label>
                <input
                  id="age"
                  v-model.number="age.value.value"
                  @blur="age.blur"
                  type="number"
                  :class="{ error: age.showError.value }"
                  placeholder="25"
                  min="1"
                  max="120"
                />
                <span v-if="age.showError.value" class="error-message">
                  {{ age.error.value }}
                </span>
              </div>
            </fieldset>

            <!-- Preferências -->
            <fieldset>
              <legend>⚙️ Preferências</legend>

              <div class="field-group">
                <label for="theme">Tema Preferido:</label>
                <select
                  id="theme"
                  v-model="theme.value.value"
                  @blur="theme.blur"
                  :class="{ error: theme.showError.value }"
                >
                  <option value="">Selecione um tema</option>
                  <option value="light">Claro</option>
                  <option value="dark">Escuro</option>
                  <option value="auto">Automático</option>
                </select>
                <span v-if="theme.showError.value" class="error-message">
                  {{ theme.error.value }}
                </span>
              </div>

              <div class="field-group">
                <label>Tecnologias de Interesse:</label>
                <div class="checkbox-group">
                  <label v-for="tech in techOptions" :key="tech" class="checkbox-label">
                    <input
                      type="checkbox"
                      :value="tech"
                      v-model="technologies.value.value"
                      @change="technologies.blur"
                    />
                    {{ tech }}
                  </label>
                </div>
                <span v-if="technologies.showError.value" class="error-message">
                  {{ technologies.error.value }}
                </span>
              </div>

              <div class="field-group">
                <label>Nível de Experiência:</label>
                <div class="radio-group">
                  <label v-for="level in experienceLevels" :key="level" class="radio-label">
                    <input
                      type="radio"
                      :value="level"
                      v-model="experience.value.value"
                      @change="experience.blur"
                    />
                    {{ level }}
                  </label>
                </div>
                <span v-if="experience.showError.value" class="error-message">
                  {{ experience.error.value }}
                </span>
              </div>
            </fieldset>

            <!-- Bio -->
            <fieldset>
              <legend>📝 Biografia</legend>

              <div class="field-group">
                <label for="bio">Conte sobre você:</label>
                <textarea
                  id="bio"
                  v-model="bio.value.value"
                  @blur="bio.blur"
                  :class="{ error: bio.showError.value }"
                  placeholder="Fale um pouco sobre você..."
                  rows="4"
                ></textarea>
                <span v-if="bio.showError.value" class="error-message">
                  {{ bio.error.value }}
                </span>
                <small class="char-count">
                  {{ bio.value.value?.length || 0 }}/500 caracteres
                </small>
              </div>
            </fieldset>

            <!-- Termos -->
            <div class="field-group">
              <label class="checkbox-label">
                <input
                  type="checkbox"
                  v-model="acceptTerms.value.value"
                  @change="acceptTerms.blur"
                />
                Aceito os termos e condições
              </label>
              <span v-if="acceptTerms.showError.value" class="error-message">
                {{ acceptTerms.error.value }}
              </span>
            </div>

            <div class="form-actions">
              <button type="submit" :disabled="!isCompleteFormValid">Enviar Form Completo</button>
              <button type="button" @click="resetCompleteForm">Resetar Tudo</button>
            </div>

            <div v-if="completeFormSubmitted" class="success-message">
              ✅ Form completo enviado com sucesso!
            </div>
          </form>
        </div>
      </section>

      <!-- Form Data Preview -->
      <section class="form-section" v-if="showFormData">
        <h2>🔍 Preview dos Dados</h2>
        <div class="preview-box">
          <h3>Form Simples:</h3>
          <pre>{{ simpleFormData }}</pre>

          <h3>Form Completo:</h3>
          <pre>{{ completeFormData }}</pre>
        </div>
      </section>

      <!-- Comparação React vs Vue -->
      <section class="form-section">
        <h2>🔄 Comparação com React</h2>
        <div class="comparison-container">
          <div class="react-column">
            <h3>React (Formik)</h3>
            <pre><code>// React com Formik
import { useFormik } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  name: Yup.string().required('Nome é obrigatório'),
  email: Yup.string()
    .email('Email inválido')
    .required('Email é obrigatório')
});

function MyForm() {
  const formik = useFormik({
    initialValues: { name: '', email: '' },
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
    }
  });

  return (
    &lt;form onSubmit={formik.handleSubmit}&gt;
      &lt;input
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
      /&gt;
      {formik.touched.name && formik.errors.name && (
        &lt;span&gt;{formik.errors.name}&lt;/span&gt;
      )}
    &lt;/form&gt;
  );
}</code></pre>
          </div>

          <div class="vue-column">
            <h3>Vue (Composable)</h3>
            <pre><code>// Vue com composable
import { useField, validationRules } from '@/composables/useFormValidation';

&lt;script setup lang="ts"&gt;
const name = useField('', [
  validationRules.required('Nome é obrigatório')
]);

const email = useField('', [
  validationRules.required('Email é obrigatório'),
  validationRules.email('Email inválido')
]);

const handleSubmit = () => {
  if (name.validate() && email.validate()) {
    console.log({ 
      name: name.value.value, 
      email: email.value.value 
    });
  }
};
&lt;/script&gt;

&lt;template&gt;
  &lt;form @submit.prevent="handleSubmit"&gt;
    &lt;input 
      v-model="name.value.value"
      @blur="name.blur"
      :class="{ error: name.showError.value }"
    /&gt;
    &lt;span v-if="name.showError.value"&gt;
      {{ name.error.value }}
    &lt;/span&gt;
  &lt;/form&gt;
&lt;/template&gt;</code></pre>
          </div>
        </div>
      </section>

      <!-- Conceitos Chave -->
      <section class="form-section">
        <h2>💡 Conceitos Chave</h2>
        <div class="concepts-grid">
          <div class="concept-card">
            <h3>v-model</h3>
            <p>Two-way data binding automático entre form e estado</p>
          </div>
          <div class="concept-card">
            <h3>Validação Reativa</h3>
            <p>Validação em tempo real com feedback visual</p>
          </div>
          <div class="concept-card">
            <h3>Composables</h3>
            <p>Lógica reutilizável para validação de forms</p>
          </div>
          <div class="concept-card">
            <h3>TypeScript</h3>
            <p>Tipagem forte para validação type-safe</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useField, validationRules } from '@/composables/useFormValidation'

// Estados dos forms
const simpleFormSubmitted = ref(false)
const completeFormSubmitted = ref(false)
const showFormData = ref(false)

// Form Simples usando useField
const name = useField('', [
  validationRules.required('Nome é obrigatório'),
  validationRules.minLength(2, 'Nome deve ter pelo menos 2 caracteres'),
])

const email = useField('', [
  validationRules.required('Email é obrigatório'),
  validationRules.email('Email inválido'),
])

// Form Completo
const fullName = useField('', [
  validationRules.required('Nome completo é obrigatório'),
  validationRules.minLength(3, 'Nome deve ter pelo menos 3 caracteres'),
])

const birthDate = useField('', [validationRules.required('Data de nascimento é obrigatória')])

const age = useField(0, [
  validationRules.required('Idade é obrigatória'),
  validationRules.min(1, 'Idade deve ser maior que 0'),
  validationRules.max(120, 'Idade deve ser menor que 120'),
])

const theme = useField('', [validationRules.required('Selecione um tema')])

const technologies = useField<string[]>(
  [],
  [
    validationRules.custom(
      (value: string[]) => value.length > 0,
      'Selecione pelo menos uma tecnologia',
    ),
  ],
)

const experience = useField('', [validationRules.required('Selecione seu nível de experiência')])

const bio = useField('', [validationRules.maxLength(500, 'Bio deve ter no máximo 500 caracteres')])

const acceptTerms = useField(false, [
  validationRules.custom((value: boolean) => value === true, 'Você deve aceitar os termos'),
])

// Opções para selects/checkboxes/radios
const techOptions = ['Vue.js', 'React', 'Angular', 'TypeScript', 'Node.js', 'Python']
const experienceLevels = ['Iniciante', 'Intermediário', 'Avançado', 'Expert']

// Validação dos forms
const isSimpleFormValid = computed(() => {
  return name.isValid.value && email.isValid.value
})

const isCompleteFormValid = computed(() => {
  return (
    fullName.isValid.value &&
    birthDate.isValid.value &&
    age.isValid.value &&
    theme.isValid.value &&
    technologies.isValid.value &&
    experience.isValid.value &&
    bio.isValid.value &&
    acceptTerms.isValid.value
  )
})

// Data dos forms para preview
const simpleFormData = computed(() => ({
  name: name.value.value,
  email: email.value.value,
}))

const completeFormData = computed(() => ({
  fullName: fullName.value.value,
  birthDate: birthDate.value.value,
  age: age.value.value,
  theme: theme.value.value,
  technologies: technologies.value.value,
  experience: experience.value.value,
  bio: bio.value.value,
  acceptTerms: acceptTerms.value.value,
}))

// Handlers
const handleSimpleSubmit = () => {
  if (name.validate() && email.validate()) {
    console.log('Form simples enviado:', simpleFormData.value)
    simpleFormSubmitted.value = true
    showFormData.value = true
    setTimeout(() => {
      simpleFormSubmitted.value = false
    }, 3000)
  }
}

const handleCompleteSubmit = () => {
  const isValid =
    fullName.validate() &&
    birthDate.validate() &&
    age.validate() &&
    theme.validate() &&
    technologies.validate() &&
    experience.validate() &&
    bio.validate() &&
    acceptTerms.validate()

  if (isValid) {
    console.log('Form completo enviado:', completeFormData.value)
    completeFormSubmitted.value = true
    showFormData.value = true
    setTimeout(() => {
      completeFormSubmitted.value = false
    }, 3000)
  }
}

const resetSimpleForm = () => {
  name.reset()
  email.reset()
  simpleFormSubmitted.value = false
}

const resetCompleteForm = () => {
  fullName.reset()
  birthDate.reset()
  age.reset()
  theme.reset()
  technologies.reset()
  experience.reset()
  bio.reset()
  acceptTerms.reset()
  completeFormSubmitted.value = false
}
</script>

<style scoped>
.forms-demo {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.subtitle {
  font-size: 1.1rem;
  color: #666;
  margin-bottom: 2rem;
  text-align: center;
}

.forms-container {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  background: #f9f9f9;
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid #e1e5e9;
}

.form-section h2 {
  margin-top: 0;
  color: #2c3e50;
  border-bottom: 2px solid #3498db;
  padding-bottom: 0.5rem;
}

.form-box {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.simple-form,
.complete-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

fieldset {
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  padding: 1.5rem;
  margin: 1rem 0;
}

legend {
  font-weight: bold;
  color: #2c3e50;
  padding: 0 1rem;
}

.field-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.field-group label {
  font-weight: 500;
  color: #2c3e50;
}

.field-group input,
.field-group select,
.field-group textarea {
  padding: 0.75rem;
  border: 2px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.2s;
}

.field-group input:focus,
.field-group select:focus,
.field-group textarea:focus {
  outline: none;
  border-color: #3498db;
}

.field-group input.error,
.field-group select.error,
.field-group textarea.error {
  border-color: #e74c3c;
}

.checkbox-group,
.radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.checkbox-label,
.radio-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.checkbox-label input,
.radio-label input {
  margin: 0;
}

.error-message {
  color: #e74c3c;
  font-size: 0.875rem;
  font-weight: 500;
}

.char-count {
  color: #666;
  font-size: 0.8rem;
  align-self: flex-end;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
}

.form-actions button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.form-actions button[type='submit'] {
  background: #3498db;
  color: white;
}

.form-actions button[type='submit']:hover:not(:disabled) {
  background: #2980b9;
}

.form-actions button[type='submit']:disabled {
  background: #bdc3c7;
  cursor: not-allowed;
}

.form-actions button[type='button'] {
  background: #95a5a6;
  color: white;
}

.form-actions button[type='button']:hover {
  background: #7f8c8d;
}

.success-message {
  background: #d4edda;
  color: #155724;
  padding: 1rem;
  border-radius: 4px;
  border: 1px solid #c3e6cb;
  margin-top: 1rem;
}

.preview-box {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.preview-box pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  margin: 1rem 0;
}

.comparison-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 1rem;
}

.react-column,
.vue-column {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.react-column h3 {
  color: #61dafb;
  margin-top: 0;
}

.vue-column h3 {
  color: #4fc08d;
  margin-top: 0;
}

.comparison-container pre {
  background: #2d3748;
  color: #e2e8f0;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 0.85rem;
  line-height: 1.4;
}

.concepts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
}

.concept-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid #3498db;
}

.concept-card h3 {
  margin-top: 0;
  color: #2c3e50;
}

.concept-card p {
  margin-bottom: 0;
  color: #666;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .forms-demo {
    padding: 1rem;
  }

  .comparison-container {
    grid-template-columns: 1fr;
  }

  .checkbox-group,
  .radio-group {
    flex-direction: column;
  }

  .form-actions {
    flex-direction: column;
  }
}
</style>

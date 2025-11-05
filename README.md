# 🚀 POC Learn Vue - Conceitos Essenciais Vue 3

Uma **Proof of Concept (POC)** completa que demonstra todos os conceitos essenciais do Vue 3 necessários para trabalhar profissionalmente no mercado. Esta aplicação foi desenvolvida como um guia prático de aprendizado, com comparações diretas aos padrões do React para facilitar a transição entre frameworks.

## 🎯 Objetivo

Implementar todos os conceitos fundamentais do Vue 3 em uma aplicação prática, cobrindo desde reatividade básica até otimizações avançadas de performance, seguindo as melhores práticas do ecossistema Vue.

## 🏗️ Arquitetura Técnica

- **Vue 3** com Composition API
- **TypeScript** (modo strict)
- **Vite** como bundler
- **Vue Router** para roteamento
- **Pinia** para gerenciamento de estado
- **Vitest** para testes unitários
- **Cypress** para testes E2E
- **ESLint + Prettier** para qualidade de código

## 📚 Conceitos Implementados

### ✅ 1. Core Vue 3 Concepts

**Localização:** `src/components/` e `src/views/HomeView.vue`

- **Reatividade**: `ref`, `reactive`, `computed`, `watch`
- **Lifecycle Hooks**: `onMounted`, `onUpdated`, `onUnmounted`
- **Templates & Diretivas**: `v-if`, `v-for`, `v-show`, `v-model`
- **Single File Components (SFC)** com `<script setup lang="ts">`

**Equivalências React:**

- `useState` → `ref`/`reactive`
- `useMemo` → `computed`
- `useEffect` → `watch`/`watchEffect`

### ✅ 2. Vue Router

**Localização:** `src/router/` e `src/views/routing/`

- **Roteamento básico e aninhado**
- **Route Guards** (beforeEnter)
- **Lazy Loading** de componentes
- **Navegação programática**
- **Parâmetros dinâmicos**

**Equivalências React:**

- React Router → Vue Router
- Route guards → Route protection patterns

### ✅ 3. Pinia State Management

**Localização:** `src/stores/`

- **Stores modulares**: `counter.ts`, `user.ts`, `settings.ts`
- **Actions e Getters**
- **Persistência de estado** (localStorage)
- **TypeScript integration**

**Equivalências React:**

- Redux/Zustand → Pinia
- Actions → Store actions
- Selectors → Getters

### ✅ 4. Composables Personalizados

**Localização:** `src/composables/`

- **useLocalStorage**: Persistência reativa
- **useFormValidation**: Validação de formulários
- **useEventBus**: Comunicação entre componentes
- **useProvideInject**: Injeção de dependência
- **usePerformance**: Otimizações e monitoramento

**Equivalências React:**

- Custom Hooks → Composables
- Context API → provide/inject

### ✅ 5. Forms e Validação

**Localização:** `src/views/FormsView.vue`

- **Validação reativa** em tempo real
- **Diferentes tipos de input**
- **Feedback visual** de erros
- **Submit handling**

**Equivalências React:**

- Formik/React Hook Form → Composable customizado

### ✅ 6. Comunicação Entre Componentes

**Localização:** `src/views/CommunicationView.vue` e `src/components/`

- **Props e Emits** tipados
- **Provide/Inject** para dependências
- **Event Bus** para comunicação global
- **Slots** para composição de componentes

**Equivalências React:**

- Props → Props
- Context API → provide/inject
- Compound Components → Slots
- Event Emitters → Custom events

### ✅ 7. Performance e Otimizações

**Localização:** `src/views/PerformanceView.vue` e `src/composables/usePerformance.ts`

- **Lazy Loading** de componentes e imagens
- **Virtual Scrolling** para listas grandes
- **Debounce e Throttle**
- **Memoização** e cache
- **Performance Monitoring**

**Equivalências React:**

- React.lazy → defineAsyncComponent
- react-window → Virtual Scrolling customizado
- useMemo → computed (cache automático)
- useCallback → computed para funções

### 🔄 8. Testes (Em desenvolvimento)

**Localização:** `src/__tests__/`

- **Vue Test Utils** para componentes
- **Vitest** para unit tests
- **Cypress** para E2E

## 🚀 Setup e Execução

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Clone o repositório
git clone <repository-url>
cd poc-learn-vue

# Instale as dependências
npm install
```

### Desenvolvimento

```bash
# Servidor de desenvolvimento
npm run dev
# Aplicação disponível em http://localhost:5173/
```

### Build de Produção

```bash
npm run build
```

### Testes

```bash
# Testes unitários
npm run test:unit

# Testes E2E
npm run test:e2e:dev
```

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ReactivityDemo.vue
│   ├── LifecycleDemo.vue
│   ├── VirtualScrollList.vue
│   ├── LazyImage.vue
│   └── ...
├── composables/         # Lógica reutilizável
│   ├── useLocalStorage.ts
│   ├── useFormValidation.ts
│   ├── usePerformance.ts
│   └── ...
├── stores/             # Pinia stores
│   ├── counter.ts
│   ├── user.ts
│   └── settings.ts
├── views/              # Páginas/Views
│   ├── HomeView.vue
│   ├── RoutingView.vue
│   ├── PiniaView.vue
│   ├── PerformanceView.vue
│   └── routing/        # Subrotas
├── router/             # Configuração de rotas
└── main.ts            # Entry point
```

## 🎨 Design Patterns Implementados

### Composition API Patterns

- **Composables** para lógica reutilizável
- **Provide/Inject** para injeção de dependência
- **Reactive refs** para estado local
- **Computed properties** para valores derivados

### Performance Patterns

- **Lazy loading** de rotas e componentes
- **Virtual scrolling** para listas grandes
- **Memoização** de cálculos pesados
- **Debounce/Throttle** para otimização de eventos

### State Management Patterns

- **Store modulares** com Pinia
- **Actions** para lógica de negócio
- **Getters** para dados derivados
- **Persistência** de estado crítico

## 🔄 Comparação React vs Vue

| Conceito        | React         | Vue 3                 |
| --------------- | ------------- | --------------------- |
| Estado local    | `useState`    | `ref`/`reactive`      |
| Estado derivado | `useMemo`     | `computed`            |
| Efeitos         | `useEffect`   | `watch`/`watchEffect` |
| Contexto        | Context API   | `provide`/`inject`    |
| Roteamento      | React Router  | Vue Router            |
| Estado global   | Redux/Zustand | Pinia                 |
| Lazy loading    | React.lazy    | defineAsyncComponent  |
| Memoização      | React.memo    | `v-memo`              |
| Custom logic    | Custom Hooks  | Composables           |

## 🛠️ Ferramentas de Desenvolvimento

### IDE Recomendado

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)

### Extensões Úteis

- **Volar** - Suporte TypeScript + Vue SFC
- **Vue DevTools** - Debug e profiling
- **ESLint** - Qualidade de código
- **Prettier** - Formatação automática

### Type Support

TypeScript configurado com modo strict para máxima segurança de tipos. O Volar fornece suporte completo para arquivos `.vue` no editor.

## 📖 Recursos de Aprendizado

### Documentação Oficial

- [Vue 3 Documentation](https://vuejs.org/)
- [Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router](https://router.vuejs.org/)

### Guias de Boas Práticas

- Consulte `.github/copilot-instructions.md` para patterns de desenvolvimento
- Consulte `.github/best-practices.md` para diretrizes detalhadas

## 🎯 Próximos Passos

1. **✅ Conceitos implementados** - Todos os conceitos essenciais estão funcionais
2. **🔄 Testes** - Implementação de testes unitários e de integração
3. **🚀 Deploy** - Configuração para produção
4. **📚 Documentação** - Guias detalhados de cada conceito

## 🤝 Contribuindo

Esta POC serve como material de aprendizado. Sugestões e melhorias são bem-vindas através de issues e pull requests.

## 📝 Licença

MIT License - Sinta-se livre para usar este projeto como base de aprendizado.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Run End-to-End Tests with [Cypress](https://www.cypress.io/)

```sh
npm run test:e2e:dev
```

This runs the end-to-end tests against the Vite development server.
It is much faster than the production build.

But it's still recommended to test the production build with `test:e2e` before deploying (e.g. in CI environments):

```sh
npm run build
npm run test:e2e
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

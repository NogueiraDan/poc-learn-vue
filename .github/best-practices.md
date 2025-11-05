# Melhores práticas & Style Guide (Vue 2/3 + TypeScript)

Você é especialista em TypeScript, Vue e no desenvolvimento de aplicações web escaláveis. Estas são as práticas recomendadas para escrever código legível, performático e acessível com Vue 3/4.

## TypeScript
- Use `strict` no `tsconfig.json`.
- Prefira inferência de tipo quando óbvia.
- Evite `any`; use `unknown` quando incerto e refine o tipo via type guards.
- Anote corretamente props com tipos explícitos em `defineProps<Type>()`.

## Estrutura de componentes
- Preferir Single-File Components (SFC) com `<script setup lang="ts">`.
- Mantenha componentes pequenos e com responsabilidade única (Single Responsibility Principle).
- Separe componentes "presentacionais" (apenas template/estilo) de componentes "contêiner" (lógica/estado).
- Use `defineProps` e `defineEmits` para props e eventos; exporte tipos reutilizáveis para props complexas.

## Reatividade e Estado Local
- Use `ref()` para valores primitivos reativos; `reactive()` para objetos complexos.
- Use `computed()` para estado derivado.
- Para escutar mudanças, use `watch()` ou `watchEffect()` quando necessário.
- Evite manipular diretamente o DOM; prefira bindings reativos.

## Estado Global
- Use Pinia como store oficial recomendada (simples, integrada ao Composition API).
- Mantenha stores focados em responsabilidade única.
- Use getters/computed para derivar dados a partir do estado.

## Templates
- Mantenha templates simples e com pouca lógica.
- Use diretivas Vue: `v-if`, `v-for`, `v-show`, `v-bind`, `v-on`. Prefira shorthands (`:`, `@`).
- Evite executar funções pesadas no template (coloque em `computed` ou variáveis reativas).
- Use `v-slot` para fornecer interfaces de extensão para componentes.
- Acessibilidade: use labels, roles e `aria-*` adequadamente.

## Estilos
- Favor `style scoped` para isolar CSS quando aplicável.
- Para estilos globais, utilize arquivos CSS/SCSS centrais.
- Use classes utilitárias (Tailwind etc.) ou CSS Modules conforme o padrão do projeto.
- Evite uso excessivo de `!important`.

## Performance
- Code-splitting e lazy-loading de rotas com Vue Router.
- Use `Suspense` + `defineAsyncComponent` para componentes assíncronos.
- Evite renderizações desnecessárias; memoize com `computed`.
- Otimize imagens e use formatos modernos (WebP/AVIF) e técnicas de lazy-loading (por exemplo, `<img loading="lazy">`).
- Monitore performance com ferramentas (Chrome DevTools, Lighthouse).

## Boas práticas de arquitetura
- Crie composables (funções `useXYZ`) para lógica reaproveitável.
- Organize código por feature (feature-first) ou por domínio quando fizer sentido.
- Use rotas aninhadas e lazy-loading para módulos grandes.
- Use contratos/DTOs para APIs e valide/transforme dados na camada de serviço.

## Testes
- Unit tests com Vue Test Utils + Vitest/Jest.
- Testes de integração para flows críticos.
- E2E com Playwright ou Cypress.
- Cobertura de testes mínima para áreas críticas (autenticação, pagamentos, forms).

## Ferramentas de desenvolvimento
- Vite como bundler de preferência.
- Volar (VSCode) para suporte TypeScript + SFC.
- ESLint + Prettier configurados para consistência.
- Husky + lint-staged para garantir qualidade em commits.

## Acessibilidade (a11y)
- Semântica HTML correta (`<button>`, `<nav>`, `<header>`, etc.).
- Labels para controles de formulário.
- Contraste adequado e foco visível.
- Testes com leitores de tela quando possível.

## Segurança
- Nunca confie em dados do cliente; sanitize inputs antes de enviar para o servidor.
- Proteja rotas sensíveis e verifique autorização no backend.
- Evite expor chaves sensíveis no frontend; use variáveis de ambiente apropriadas no build.

## Serviços / Injeção de dependência
- Use composables, factories ou `provide`/`inject` para dependências que precisem ser compartilhadas entre componentes.
- Para serviços singleton, prefira uma instância exportada (p. ex. um cliente HTTP) ou uma store (Pinia).

## Migration notes (de Angular para Vue)
- `signals` → `ref` / `reactive` / `computed`.
- `@Input` / `@Output` → `props` / `emits`.
- `inject()` → `provide` / `inject` ou composables.
- `NgOptimizedImage` → otimizações manuais de imagem + `loading="lazy"` e libs de imagem modernas.
- `NgModules` / `standalone` não se aplicam; use SFCs e Vue Router.

## Checklist rápido — ao criar ou revisar um componente Vue
- [ ] Componente pequena responsabilidade única?
- [ ] Lógica no `<script setup>`; template enxuto?
- [ ] Props tipados (`defineProps`) e emits declarados (`defineEmits`)?
- [ ] Estado local com `ref`/`reactive` e derivados com `computed`?
- [ ] Reutilização via composables ou stores (Pinia) quando aplicável?
- [ ] Rotas lazy-loaded quando grande/menos crítico?
- [ ] Testes unitários/integração para comportamento crítico?
- [ ] Acessibilidade e labels corretos?
- [ ] Lint + formatação configurados e passando?

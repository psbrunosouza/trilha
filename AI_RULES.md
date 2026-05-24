# Regras Mandatórias para IA no Projeto Trila

Este documento define regras obrigatórias para qualquer solicitação futura de implementação, refatoração ou documentação.

## Regras Gerais

- Seguir sempre **DRY**, **Clean Code** e **Clean Architecture** (versão pragmática).
- Evitar duplicação de lógica e estilos.
- Priorizar legibilidade, previsibilidade e simplicidade.
- Toda decisão técnica deve manter consistência com este documento.

## Regras Frontend (Angular)

- Usar práticas modernas do Angular.
- Preferir APIs de **signals** (`signal`, `computed`, `effect`).
- Inputs/outputs de componente devem usar **`input()`** e **`output()`**.
- Componentes em `src/app/components` devem ser componentes de apresentação:
  - Simples
  - Reutilizáveis
  - Sem regra de negócio complexa
  - Emitindo eventos para camadas superiores
  - Devem aceitar classes customizáveis via input livre (ex.: `className`) mesclando com CVA + `tailwind-merge`
- Estado deve ser simples e explícito em stores locais (`src/app/state`) com signals.
- Não introduzir NgRx sem necessidade explícita.

## Regras de Tema (Tailwind + Tokens)

É obrigatório seguir o sistema de tema e evitar cores hardcoded.

Tokens obrigatórios:
- `primary` (bg/content)
- `secondary` (bg/content)
- `accent` (bg/content)
- `muted`
- `destructive`
- `base`
- `border`
- `input`
- `ring`

Regras:
- Sempre recorrer primeiro ao tema para qualquer decisão visual.
- Cores devem ser aplicadas por tokens; não usar valores soltos em componentes.
- Variações de componente devem usar **CVA** (`class-variance-authority`).
- Utilitário de merge de classes deve usar `tailwind-merge` + `clsx`.

## Regras Backend (NestJS)

- Arquitetura em camadas simples:
  - `domain`: entidades e contratos de repositório
  - `application`: casos de uso e serviços de aplicação
  - `infrastructure`: integrações técnicas (Prisma, estratégias, config)
  - `presentation`: controllers, DTOs, guards e entrada HTTP
- Manter domínio desacoplado de frameworks externos quando possível.
- Prisma é o acesso principal ao banco.
- Banco padrão: PostgreSQL.
- Autenticação obrigatória no baseline:
  - JWT local
  - Google OAuth
- API versionada e documentada em OpenAPI/Swagger.

## Qualidade e Processo

- Sempre incluir testes para partes novas relevantes:
  - Unitários (serviços/casos de uso)
  - Integração/e2e básicos para rotas críticas
- Validar lint/build/test antes de concluir tarefas relevantes.
- Documentar mudanças arquiteturais no `README.md` quando houver impacto estrutural.

## Convenções de Branch e Commit

- Branches:
  - `feat/<escopo>`
  - `fix/<escopo>`
  - `chore/<escopo>`
  - `docs/<escopo>`
- Commits (estilo Conventional Commits):
  - `feat: ...`
  - `fix: ...`
  - `chore: ...`
  - `docs: ...`
  - `refactor: ...`
  - `test: ...`

## Checklist Mínimo por Entrega

- Estrutura em camadas respeitada.
- Tema aplicado sem cor hardcoded fora dos tokens.
- Componentes reutilizáveis simples com `input()`/`output()`.
- Componentes aceitando classe custom livre com merge de classes.
- Estado em signals quando aplicável.
- Testes básicos atualizados.
- README atualizado se houver mudança arquitetural.

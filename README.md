# Trila

Uma rede social operacional para projetos.

O Trila transforma **projetos em comunidades vivas**, conectando comunicação, tarefas, documentação e histórico em um único feed colaborativo.

## Visão do Produto

O conceito central é **Projeto como Comunidade**:
- Cada projeto tem participantes, contexto compartilhado e timeline viva.
- Toda atividade relevante gera histórico e pode ser discutida.
- O feed é o núcleo do MVP.

## Entidades Principais

- **Usuário**: perfil público, participação em projetos, publicações, tarefas e fragmentos.
- **Organização**: entidade institucional com membros e projetos.
- **Projeto**: espaço principal de colaboração.
- **Participante**: associação entre usuário e projeto.
- **Publicação**: conteúdo manual, automático (sistema) ou gerado por IA.
- **Tarefa**: atividade executável com status e responsável.
- **Fragmento**: conhecimento estruturado (texto, markdown, PDF, imagem, link, documento, código, vídeo).

## MVP

Três pilares:
- **Perfil Social**: presença pública e histórico.
- **Projetos**: participantes, tarefas, fragmentos e feed.
- **Feed Vivo**: timeline central do projeto.

## Estrutura do Repositório

```text
trilha/
  frontend/  -> Angular + Tailwind + design system próprio
  backend/   -> NestJS + Prisma + Postgres + JWT + Google OAuth
```

Não é monorepo. São dois projetos independentes na mesma raiz.

## Stack

### Frontend
- Angular moderno (standalone + signals)
- Tailwind CSS
- CVA (`class-variance-authority`) + `tailwind-merge`
- Componentes reutilizáveis em `src/app/components`
- Estado simples via stores com signals em `src/app/state`

### Backend
- NestJS
- Arquitetura limpa simplificada por camadas:
  - `domain`
  - `application`
  - `infrastructure`
  - `presentation`
- Prisma ORM
- PostgreSQL
- Autenticação JWT + Login Google
- Swagger/OpenAPI em `/api/docs`

## Contrato de API

- API versionada em `/api/v1`
- OpenAPI é a fonte de verdade do contrato
- Sem pacote compartilhado de tipos entre frontend/backend nesta fase

## Subir com Docker

1. Opcional: exportar variáveis Google OAuth no shell
```bash
export GOOGLE_CLIENT_ID="..."
export GOOGLE_CLIENT_SECRET="..."
```

2. Subir containers
```bash
docker compose up --build
```

3. Endpoints
- Frontend: `http://localhost:4200`
- Backend API: `http://localhost:3000/api/v1`
- Swagger: `http://localhost:3000/api/docs`

## Comandos úteis

### Frontend
```bash
cd frontend
npm run start
npm run test
npm run build
```

### Backend
```bash
cd backend
npm run start:dev
npm run test
npm run test:e2e
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

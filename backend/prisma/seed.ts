import { PrismaClient } from '@prisma/client';
import { hash } from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash('admin123', 10);

  const org = await prisma.organization.upsert({
    where: { id: 'org-seed' },
    update: {},
    create: {
      id: 'org-seed',
      name: 'Trila Labs',
      description: 'Organização seed para ambiente local'
    }
  });

  const user = await prisma.user.upsert({
    where: { email: 'admin@trila.local' },
    update: {},
    create: {
      name: 'Admin Trila',
      username: 'admin-trila',
      email: 'admin@trila.local',
      passwordHash
    }
  });

  const project = await prisma.project.upsert({
    where: { id: 'project-seed' },
    update: {},
    create: {
      id: 'project-seed',
      name: 'Projeto Seed Trila',
      description: 'Projeto inicial para validar feed, tarefas e fragmentos',
      organizationId: org.id
    }
  });

  await prisma.participant.upsert({
    where: {
      userId_projectId: {
        userId: user.id,
        projectId: project.id
      }
    },
    update: {},
    create: {
      userId: user.id,
      projectId: project.id
    }
  });

  await prisma.publication.upsert({
    where: { id: 'publication-seed' },
    update: {},
    create: {
      id: 'publication-seed',
      title: 'Projeto Trila iniciado',
      content: 'Primeira publicação do projeto seed para validar o feed vivo.',
      type: 'Atualizacao',
      origin: 'Sistema',
      authorId: user.id,
      projectId: project.id
    }
  });

  await prisma.task.upsert({
    where: { id: 'task-seed' },
    update: {},
    create: {
      id: 'task-seed',
      title: 'Validar fluxo inicial do MVP',
      description: 'Conferir autenticação, projeto, feed, tarefas, fragmentos e participantes.',
      status: 'Aberta',
      responsibleId: user.id,
      projectId: project.id
    }
  });

  await prisma.fragment.upsert({
    where: { id: 'fragment-seed' },
    update: {},
    create: {
      id: 'fragment-seed',
      title: 'Escopo do MVP',
      description: 'Resumo inicial das entidades e páginas do Trila.',
      type: 'Markdown',
      content: '# Trila MVP\n\nFeed vivo, tarefas, fragmentos e participantes.',
      tags: ['mvp', 'feed', 'projeto'],
      projectId: project.id
    }
  });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

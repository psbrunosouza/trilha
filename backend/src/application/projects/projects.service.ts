import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/persistence/prisma/prisma.service';
import { CreateCommentRequest } from '../../presentation/common/dto/create-comment.request';
import { CreateFragmentRequest } from '../../presentation/common/dto/create-fragment.request';
import { CreateProjectRequest } from '../../presentation/common/dto/create-project.request';
import { CreatePublicationRequest } from '../../presentation/common/dto/create-publication.request';
import { CreateTaskRequest } from '../../presentation/common/dto/create-task.request';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
      include: { organization: true, participants: { include: { user: true } } }
    });
  }

  create(input: CreateProjectRequest) {
    return this.prisma.project.create({ data: input });
  }

  find(id: string) {
    return this.prisma.project.findUnique({
      where: { id },
      include: {
        organization: true,
        participants: { include: { user: true } },
        publications: { orderBy: { createdAt: 'desc' } },
        tasks: true,
        fragments: true
      }
    });
  }

  update(id: string, input: Partial<CreateProjectRequest>) {
    return this.prisma.project.update({ where: { id }, data: input });
  }

  listPublications(projectId: string) {
    return this.prisma.publication.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      include: { author: true, comments: { include: { author: true }, orderBy: { createdAt: 'asc' } } }
    });
  }

  createPublication(projectId: string, input: CreatePublicationRequest) {
    return this.prisma.publication.create({
      data: {
        projectId,
        title: input.title,
        content: input.content,
        type: input.type,
        origin: input.origin ?? 'Manual',
        authorId: input.authorId,
        references: input.references
      }
    });
  }

  addComment(publicationId: string, input: CreateCommentRequest) {
    return this.prisma.comment.create({
      data: {
        publicationId,
        content: input.content,
        authorId: input.authorId
      }
    });
  }

  listTasks(projectId: string) {
    return this.prisma.task.findMany({
      where: { projectId },
      orderBy: { createdAt: 'desc' },
      include: { responsible: true }
    });
  }

  createTask(projectId: string, input: CreateTaskRequest) {
    return this.prisma.task.create({
      data: {
        projectId,
        title: input.title,
        description: input.description,
        status: input.status,
        responsibleId: input.responsibleId
      }
    });
  }

  listFragments(projectId: string) {
    return this.prisma.fragment.findMany({ where: { projectId }, orderBy: { updatedAt: 'desc' } });
  }

  createFragment(projectId: string, input: CreateFragmentRequest) {
    return this.prisma.fragment.create({
      data: {
        projectId,
        title: input.title,
        description: input.description,
        type: input.type,
        content: input.content,
        tags: input.tags ?? []
      }
    });
  }

  listParticipants(projectId: string) {
    return this.prisma.participant.findMany({ where: { projectId }, include: { user: true } });
  }

  addParticipant(projectId: string, userId: string) {
    return this.prisma.participant.create({ data: { projectId, userId } });
  }

  removeParticipant(projectId: string, userId: string) {
    return this.prisma.participant.delete({
      where: { userId_projectId: { projectId, userId } }
    });
  }
}

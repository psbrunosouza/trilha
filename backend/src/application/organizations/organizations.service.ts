import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/persistence/prisma/prisma.service';
import { CreateOrganizationRequest } from '../../presentation/common/dto/create-organization.request';

@Injectable()
export class OrganizationsService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.organization.findMany({
      orderBy: { createdAt: 'desc' },
      include: { projects: true }
    });
  }

  create(input: CreateOrganizationRequest) {
    return this.prisma.organization.create({ data: input });
  }

  find(id: string) {
    return this.prisma.organization.findUnique({
      where: { id },
      include: {
        projects: {
          orderBy: { updatedAt: 'desc' }
        }
      }
    });
  }

  update(id: string, input: Partial<CreateOrganizationRequest>) {
    return this.prisma.organization.update({ where: { id }, data: input });
  }

  listPublications(id: string) {
    return this.prisma.publication.findMany({
      where: {
        project: {
          organizationId: id
        }
      },
      include: {
        project: true,
        author: true
      },
      orderBy: { createdAt: 'desc' }
    });
  }
}

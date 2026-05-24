import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../infrastructure/persistence/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        name: true,
        username: true,
        bio: true,
        avatar: true,
        banner: true,
        email: true,
        createdAt: true
      }
    });
  }

  findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username },
      select: {
        id: true,
        name: true,
        username: true,
        bio: true,
        avatar: true,
        banner: true,
        email: true,
        publications: { orderBy: { createdAt: 'desc' } },
        memberships: { include: { project: { include: { organization: true } } } }
      }
    });
  }
}

import { Injectable } from '@nestjs/common';
import { User, Prisma } from '@prisma/client';
import { UserEntity } from '../../../domain/entities/user.entity';
import { CreateUserData, UserRepository } from '../../../domain/repositories/user.repository';
import { PrismaService } from './prisma.service';

@Injectable()
export class PrismaUserRepository extends UserRepository {
  constructor(private readonly prisma: PrismaService) {
    super();
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { email } });
    return user ? this.map(user) : null;
  }

  async findByGoogleId(googleId: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { googleId } });
    return user ? this.map(user) : null;
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    return user ? this.map(user) : null;
  }

  async create(data: CreateUserData): Promise<UserEntity> {
    const payload: Prisma.UserCreateInput = {
      name: data.name,
      username: data.username,
      email: data.email,
      passwordHash: data.passwordHash ?? null,
      googleId: data.googleId ?? null
    };

    const user = await this.prisma.user.create({ data: payload });
    return this.map(user);
  }

  private map(user: User): UserEntity {
    return {
      id: user.id,
      name: user.name,
      username: user.username,
      bio: user.bio,
      avatar: user.avatar,
      banner: user.banner,
      email: user.email,
      passwordHash: user.passwordHash,
      googleId: user.googleId,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}

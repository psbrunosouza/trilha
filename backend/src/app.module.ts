import { Module } from '@nestjs/common';
import { ConfigModule } from './infrastructure/config/config.module';
import { PrismaModule } from './infrastructure/persistence/prisma/prisma.module';
import { AuthModule } from './presentation/auth/auth.module';
import { HealthModule } from './presentation/health/health.module';
import { OrganizationsModule } from './presentation/organizations/organizations.module';
import { ProjectsModule } from './presentation/projects/projects.module';
import { UsersModule } from './presentation/users/users.module';

@Module({
  imports: [ConfigModule, PrismaModule, AuthModule, HealthModule, UsersModule, OrganizationsModule, ProjectsModule]
})
export class AppModule {}

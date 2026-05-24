import { Module } from '@nestjs/common';
import { ProjectsService } from '../../application/projects/projects.service';
import { ProjectsController } from './projects.controller';

@Module({
  controllers: [ProjectsController],
  providers: [ProjectsService]
})
export class ProjectsModule {}

import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProjectsService } from '../../application/projects/projects.service';
import { CreateCommentRequest } from '../common/dto/create-comment.request';
import { CreateFragmentRequest } from '../common/dto/create-fragment.request';
import { CreateProjectRequest } from '../common/dto/create-project.request';
import { CreatePublicationRequest } from '../common/dto/create-publication.request';
import { CreateTaskRequest } from '../common/dto/create-task.request';

@ApiTags('projects')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  list() {
    return this.projectsService.list();
  }

  @Post()
  create(@Body() body: CreateProjectRequest) {
    return this.projectsService.create(body);
  }

  @Get(':id')
  find(@Param('id') id: string) {
    return this.projectsService.find(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Partial<CreateProjectRequest>) {
    return this.projectsService.update(id, body);
  }

  @Get(':id/publications')
  listPublications(@Param('id') id: string) {
    return this.projectsService.listPublications(id);
  }

  @Post(':id/publications')
  createPublication(@Param('id') id: string, @Body() body: CreatePublicationRequest) {
    return this.projectsService.createPublication(id, body);
  }

  @Post('publications/:publicationId/comments')
  addComment(@Param('publicationId') publicationId: string, @Body() body: CreateCommentRequest) {
    return this.projectsService.addComment(publicationId, body);
  }

  @Get(':id/tasks')
  listTasks(@Param('id') id: string) {
    return this.projectsService.listTasks(id);
  }

  @Post(':id/tasks')
  createTask(@Param('id') id: string, @Body() body: CreateTaskRequest) {
    return this.projectsService.createTask(id, body);
  }

  @Get(':id/fragments')
  listFragments(@Param('id') id: string) {
    return this.projectsService.listFragments(id);
  }

  @Post(':id/fragments')
  createFragment(@Param('id') id: string, @Body() body: CreateFragmentRequest) {
    return this.projectsService.createFragment(id, body);
  }

  @Get(':id/participants')
  listParticipants(@Param('id') id: string) {
    return this.projectsService.listParticipants(id);
  }

  @Post(':id/participants/:userId')
  addParticipant(@Param('id') id: string, @Param('userId') userId: string) {
    return this.projectsService.addParticipant(id, userId);
  }

  @Delete(':id/participants/:userId')
  removeParticipant(@Param('id') id: string, @Param('userId') userId: string) {
    return this.projectsService.removeParticipant(id, userId);
  }
}

import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { OrganizationsService } from '../../application/organizations/organizations.service';
import { CreateOrganizationRequest } from '../common/dto/create-organization.request';

@ApiTags('organizations')
@Controller('organizations')
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Get()
  list() {
    return this.organizationsService.list();
  }

  @Post()
  create(@Body() body: CreateOrganizationRequest) {
    return this.organizationsService.create(body);
  }

  @Get(':id')
  find(@Param('id') id: string) {
    return this.organizationsService.find(id);
  }

  @Get(':id/publications')
  listPublications(@Param('id') id: string) {
    return this.organizationsService.listPublications(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Partial<CreateOrganizationRequest>) {
    return this.organizationsService.update(id, body);
  }
}

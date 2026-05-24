import { Module } from '@nestjs/common';
import { OrganizationsService } from '../../application/organizations/organizations.service';
import { OrganizationsController } from './organizations.controller';

@Module({
  controllers: [OrganizationsController],
  providers: [OrganizationsService]
})
export class OrganizationsModule {}

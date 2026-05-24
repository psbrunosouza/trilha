import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PublicationOrigin, PublicationType } from '@prisma/client';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class CreatePublicationRequest {
  @ApiProperty()
  @IsString()
  title!: string;

  @ApiProperty()
  @IsString()
  content!: string;

  @ApiProperty({ enum: PublicationType })
  @IsEnum(PublicationType)
  type!: PublicationType;

  @ApiPropertyOptional({ enum: PublicationOrigin, default: PublicationOrigin.Manual })
  @IsOptional()
  @IsEnum(PublicationOrigin)
  origin?: PublicationOrigin;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  authorId?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  references?: string;
}

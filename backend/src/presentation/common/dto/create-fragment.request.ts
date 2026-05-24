import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FragmentType } from '@prisma/client';
import { IsArray, IsEnum, IsOptional, IsString } from 'class-validator';

export class CreateFragmentRequest {
  @ApiProperty()
  @IsString()
  title!: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ enum: FragmentType })
  @IsEnum(FragmentType)
  type!: FragmentType;

  @ApiProperty()
  @IsString()
  content!: string;

  @ApiPropertyOptional({ type: [String] })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}

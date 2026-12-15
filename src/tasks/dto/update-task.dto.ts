import { IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateTaskDto {
  @ApiProperty({ example: 'Обновленное название', required: false })
  @IsOptional()
  @IsString()
  title?: string;

  @ApiProperty({ example: 'Новое описание', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'done', required: false, enum: ['open', 'in_progress', 'done'] })
  @IsOptional()
  @IsIn(['open', 'in_progress', 'done'])
  status?: string;
}

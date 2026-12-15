import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateLogDto {
  @ApiProperty({ example: 'TASK_CREATED' })
  @IsString()
  action: string;

  @ApiProperty({ example: 1 })
  @IsNumber()
  userId: number;

  @ApiProperty({ example: 10, required: false })
  @IsOptional()
  @IsNumber()
  taskId?: number;

  @ApiProperty({ example: 'Создана новая задача', required: false })
  @IsOptional()
  @IsString()
  details?: string;
}

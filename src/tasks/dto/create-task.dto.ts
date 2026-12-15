import { IsString, IsOptional, IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTaskDto {
  @ApiProperty({ example: 'Сдать КТ 6 по NestJS' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'Запустить docker compose и сделать скрины Swagger', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: 'open', required: false, enum: ['open', 'in_progress', 'done'] })
  @IsOptional()
  @IsIn(['open', 'in_progress', 'done'])
  status?: string;
}

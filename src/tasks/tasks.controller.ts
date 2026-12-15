import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Request, ParseIntPipe } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Tasks (PostgreSQL)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @ApiOperation({ summary: 'Создать задачу (пишет также лог в MongoDB)' })
  create(@Body() dto: CreateTaskDto, @Request() req) {
    return this.tasksService.create(dto, req.user.userId);
  }

  @Get()
  @ApiOperation({ summary: 'Получить задачи с фильтрацией через QueryBuilder' })
  @ApiQuery({ name: 'status', required: false, enum: ['open', 'in_progress', 'done'] })
  @ApiQuery({ name: 'search', required: false })
  findAll(@Query('status') status?: string, @Query('search') search?: string) {
    return this.tasksService.findAllFiltered(status, search);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Обновить задачу по ID' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskDto, @Request() req) {
    return this.tasksService.update(id, dto, req.user.userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить задачу по ID' })
  remove(@Param('id', ParseIntPipe) id: number, @Request() req) {
    return this.tasksService.remove(id, req.user.userId);
  }
}

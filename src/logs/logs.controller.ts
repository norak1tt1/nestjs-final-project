import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { LogsService } from './logs.service';
import { CreateLogDto } from './dto/create-log.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Logs (MongoDB)')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('logs')
export class LogsController {
  constructor(private readonly logsService: LogsService) {}

  @Post()
  @ApiOperation({ summary: 'Создать запись лога в MongoDB' })
  create(@Body() dto: CreateLogDto) {
    return this.logsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Получить все логи из MongoDB' })
  findAll() {
    return this.logsService.findAll();
  }

  @Get('stats')
  @ApiOperation({ summary: 'Агрегация статистики событий (MongoDB aggregate)' })
  getStats() {
    return this.logsService.getStatsByAction();
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Удалить лог по ID' })
  remove(@Param('id') id: string) {
    return this.logsService.remove(id);
  }
}

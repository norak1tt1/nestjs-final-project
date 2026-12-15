import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { LogsService } from '../logs/logs.service';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepo: Repository<Task>,
    private logsService: LogsService,
  ) {}

  async create(dto: CreateTaskDto, userId: number): Promise<Task> {
    const task = this.tasksRepo.create({ ...dto, userId });
    const saved = await this.tasksRepo.save(task);

    await this.logsService.create({
      action: 'TASK_CREATED',
      userId,
      taskId: saved.id,
      details: `Создана задача: ${saved.title}`,
    });

    return saved;
  }

  async findAllFiltered(status?: string, search?: string): Promise<Task[]> {   
    const qb = this.tasksRepo
      .createQueryBuilder('task')
      .leftJoinAndSelect('task.user', 'user')
      .select([
        'task.id',
        'task.title',
        'task.description',
        'task.status',
        'task.userId',
        'user.id',
        'user.email',
        'user.role',
      ]);

    if (status) {
      qb.andWhere('task.status = :status', { status });
    }

    if (search) {
      qb.andWhere('task.title ILIKE :search', { search: `%${search}%` });
    }

    return qb.orderBy('task.id', 'DESC').getMany();
  }

  async update(id: number, dto: UpdateTaskDto, userId: number): Promise<Task> {
    const task = await this.tasksRepo.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    Object.assign(task, dto);
    const updated = await this.tasksRepo.save(task);

    await this.logsService.create({
      action: 'TASK_UPDATED',
      userId,
      taskId: updated.id,
      details: `Обновлена задача #${updated.id}, статус: ${updated.status}`,
    });

    return updated;
  }

  async remove(id: number, userId: number) {
    const task = await this.tasksRepo.findOne({ where: { id } });
    if (!task) {
      throw new NotFoundException('Задача не найдена');
    }

    await this.tasksRepo.remove(task);

    await this.logsService.create({
      action: 'TASK_DELETED',
      userId,
      taskId: id,
      details: `Удалена задача #${id}`,
    });

    return { deleted: true, id };
  }
}

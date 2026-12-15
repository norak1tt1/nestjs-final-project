import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ActionLog } from './schemas/action-log.schema';
import { CreateLogDto } from './dto/create-log.dto';

@Injectable()
export class LogsService {
  constructor(
    @InjectModel(ActionLog.name)
    private logModel: Model<ActionLog>,
  ) {}

  async create(dto: CreateLogDto): Promise<ActionLog> {
    const log = new this.logModel(dto);
    return log.save();
  }

  async findAll(): Promise<ActionLog[]> {
    return this.logModel.find().sort({ createdAt: -1 }).exec();
  }

  async remove(id: string) {
    return this.logModel.findByIdAndDelete(id).exec();
  }

  async getStatsByAction() {
    // Агрегация MongoDB с двумя стадиями ($match и $group)
    return this.logModel.aggregate([
      { $match: { userId: { $exists: true } } },
      {
        $group: {
          _id: '$action',
          totalEvents: { $sum: 1 },
          uniqueUsers: { $addToSet: '$userId' },
        },
      },
      {
        $project: {
          action: '$_id',
          totalEvents: 1,
          usersCount: { $size: '$uniqueUsers' },
          _id: 0,
        },
      },
    ]);
  }
}

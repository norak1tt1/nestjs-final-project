import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class ActionLog extends Document {
  @Prop({ required: true })
  action: string;

  @Prop({ required: true })
  userId: number;

  @Prop()
  taskId: number;

  @Prop()
  details: string;
}

export const ActionLogSchema = SchemaFactory.createForClass(ActionLog);

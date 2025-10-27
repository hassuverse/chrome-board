import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type TaskDocument = Task & Document;

@Schema({ timestamps: true })
export class Task {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  projectId: string;

  @Prop({ required: true, enum: ['high', 'medium', 'low'], default: 'medium' })
  priority: string;

  @Prop({ required: true })
  deadline: string;

  @Prop({ required: true, enum: ['todo', 'in-progress', 'done'], default: 'todo' })
  status: string;

  @Prop()
  createdAt: Date;

  @Prop()
  updatedAt: Date;
}

export const TaskSchema = SchemaFactory.createForClass(Task);

import { IsString, IsEnum, IsOptional } from 'class-validator';

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  projectId?: string;

  @IsEnum(['high', 'medium', 'low'])
  @IsOptional()
  priority?: string;

  @IsString()
  @IsOptional()
  deadline?: string;

  @IsEnum(['todo', 'in-progress', 'done'])
  @IsOptional()
  status?: string;
}

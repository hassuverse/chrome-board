import { IsString, IsEnum, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsEnum(['high', 'medium', 'low'])
  priority: string;

  @IsString()
  @IsNotEmpty()
  deadline: string;

  @IsEnum(['todo', 'in-progress', 'done'])
  @IsOptional()
  status?: string;
}

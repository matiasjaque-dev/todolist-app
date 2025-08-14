import {
  IsString,
  IsBoolean,
  IsArray,
  IsDate,
  MaxLength,
  ArrayMaxSize,
} from "class-validator";
import { Type } from "class-transformer";

export class CreateTaskDto {
  @IsString()
  @MaxLength(255)
  title: string;

  @IsString()
  description: string;

  @IsBoolean()
  completed: boolean;

  @IsArray()
  @IsString({ each: true })
  @ArrayMaxSize(10)
  tags: string[];

  @IsDate()
  @Type(() => Date)
  dueDate: Date;
}

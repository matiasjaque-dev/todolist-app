import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TasksService } from './tasks.service';
import { TasksController, TagsController } from './tasks.controller';
import { Task } from './entities/task.entity';

@Module({
  imports: [SequelizeModule.forFeature([Task])],
  controllers: [TasksController, TagsController],
  providers: [TasksService],
  exports: [TasksService],
})
export class TasksModule {}
import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { Task } from "./entities/task.entity";
import { CreateTaskDto } from "./dto/create-task.dto";
import { UpdateTaskDto } from "./dto/update-task.dto";
import { Op } from "sequelize";

interface FindAllFilters {
  completed?: boolean;
  tag?: string;
  search?: string;
}

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task)
    private taskModel: typeof Task
  ) {}

  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      const taskData = {
        ...createTaskDto,
        // Solo convierte a Date, ya viene con el formato correcto
        dueDate: createTaskDto.dueDate ? new Date(createTaskDto.dueDate) : null,
      };

      return await this.taskModel.create(taskData);
    } catch (error) {
      console.error("Error creating task:", error); // Para debug
      throw new BadRequestException("Error al crear la tarea");
    }
  }

  async findAll(filters: FindAllFilters = {}): Promise<Task[]> {
    const where: any = {};

    // Filtro por completed
    if (filters.completed !== undefined) {
      where.completed = filters.completed;
    }

    // Filtro por tag
    if (filters.tag) {
      where.tags = {
        [Op.contains]: [filters.tag],
      };
    }

    // Búsqueda por título o descripción
    if (filters.search) {
      where[Op.or] = [
        {
          title: {
            [Op.iLike]: `%${filters.search}%`,
          },
        },
        {
          description: {
            [Op.iLike]: `%${filters.search}%`,
          },
        },
      ];
    }

    return await this.taskModel.findAll({
      where,
      order: [["createdAt", "DESC"]],
    });
  }

  async findOne(id: number): Promise<Task> {
    const task = await this.taskModel.findByPk(id);

    if (!task) {
      throw new NotFoundException(`Tarea con el ${id} no encontrada`);
    }

    return task;
  }

  async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id);

    try {
      const updateData = {
        ...updateTaskDto,
        dueDate: updateTaskDto.dueDate
          ? new Date(updateTaskDto.dueDate)
          : task.dueDate,
      };

      await task.update(updateData);
      return task;
    } catch (error) {
      throw new BadRequestException("Error al actualizar la tarea");
    }
  }

  async remove(id: number): Promise<void> {
    const task = await this.findOne(id);
    await task.destroy();
  }

  async getAllTags(): Promise<string[]> {
    const tasks = await this.taskModel.findAll({
      attributes: ["tags"],
      where: {
        tags: {
          [Op.ne]: [],
        },
      },
    });

    const allTags = tasks.reduce((acc: string[], task) => {
      return [...acc, ...task.tags];
    }, []);

    // Remover duplicados y ordenar
    return [...new Set(allTags)].sort();
  }
}

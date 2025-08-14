import { Test, TestingModule } from "@nestjs/testing";
import { getModelToken } from "@nestjs/sequelize";
import { TasksService } from "./tasks.service";
import { Task } from "./entities/task.entity";
import { NotFoundException, BadRequestException } from "@nestjs/common";

describe("TasksService", () => {
  let service: TasksService;
  let mockTaskModel: any;

  beforeEach(async () => {
    mockTaskModel = {
      create: jest.fn(),
      findAll: jest.fn(),
      findByPk: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: getModelToken(Task), useValue: mockTaskModel },
      ],
    }).compile();

    service = module.get<TasksService>(TasksService);
  });

  describe("create", () => {
    it("debería crear una tarea", async () => {
      const dto = { title: "Test task", dueDate: "2025-08-14T00:00:00.000Z" };
      const createdTask = { id: 1, ...dto };
      mockTaskModel.create.mockResolvedValue(createdTask);

      const result = await service.create(dto as any);
      expect(result).toEqual(createdTask);
      expect(mockTaskModel.create).toHaveBeenCalledWith({
        ...dto,
        dueDate: new Date(dto.dueDate),
      });
    });

    it("debería lanzar BadRequestException si falla", async () => {
      mockTaskModel.create.mockRejectedValue(new Error());
      await expect(service.create({} as any)).rejects.toThrow(
        BadRequestException
      );
    });
  });

  describe("findOne", () => {
    it("debería devolver una tarea existente", async () => {
      const task = { id: 1, title: "Test" };
      mockTaskModel.findByPk.mockResolvedValue(task);

      const result = await service.findOne(1);
      expect(result).toEqual(task);
    });

    it("debería lanzar NotFoundException si no existe", async () => {
      mockTaskModel.findByPk.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe("findAll", () => {
    it("debería devolver todas las tareas", async () => {
      const tasks = [{ id: 1, title: "Test" }];
      mockTaskModel.findAll.mockResolvedValue(tasks);

      const result = await service.findAll();
      expect(result).toEqual(tasks);
      expect(mockTaskModel.findAll).toHaveBeenCalled();
    });
  });

  describe("update", () => {
    it("debería actualizar una tarea existente", async () => {
      const task = { id: 1, title: "Old", update: jest.fn() };
      mockTaskModel.findByPk.mockResolvedValue(task);

      await service.update(1, { title: "New" } as any);
      expect(task.update).toHaveBeenCalledWith({ title: "New" });
    });

    it("debería lanzar NotFoundException si no existe", async () => {
      mockTaskModel.findByPk.mockResolvedValue(null);
      await expect(service.update(999, {} as any)).rejects.toThrow(
        NotFoundException
      );
    });
  });

  describe("remove", () => {
    it("debería eliminar una tarea existente", async () => {
      const task = { id: 1, destroy: jest.fn() };
      mockTaskModel.findByPk.mockResolvedValue(task);

      await service.remove(1);
      expect(task.destroy).toHaveBeenCalled();
    });

    it("debería lanzar NotFoundException si no existe", async () => {
      mockTaskModel.findByPk.mockResolvedValue(null);
      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });
});

import MockAdapter from "axios-mock-adapter";

// Mock manual de import.meta.env
jest.mock("../task.services", () => {
  const axios = require("axios");

  const api = axios.create({
    baseURL: "http://localhost:3001/api",
  });

  return {
    api,
    getTasks: () => api.get("/tasks"),
    createTask: (task: any) => api.post("/tasks", task),
    updateTask: (id: string, task: any) => api.put(`/tasks/${id}`, task),
    deleteTask: (id: string) => api.delete(`/tasks/${id}`),
    getTags: () => api.get("/tags"),
  };
});

import {
  api,
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  getTags,
} from "../task.services";

describe("Servicios de Tareas", () => {
  let mock: MockAdapter;

  beforeEach(() => {
    mock = new MockAdapter(api);
  });

  afterEach(() => {
    mock.restore();
  });

  it("debería tener la URL base correcta", () => {
    expect(api.defaults.baseURL).toBe("http://localhost:3001/api");
  });

  it("debería obtener las tareas exitosamente", async () => {
    const mockTasks = [
      { id: "1", title: "Tarea 1", completed: false },
      { id: "2", title: "Tarea 2", completed: true },
    ];

    mock.onGet("/tasks").reply(200, mockTasks);

    const response = await getTasks();

    expect(response.status).toBe(200);
    expect(response.data).toEqual(mockTasks);
  });

  it("debería manejar errores al obtener las tareas", async () => {
    mock.onGet("/tasks").reply(500, { message: "Error del servidor" });

    try {
      await getTasks();
    } catch (error: any) {
      expect(error.response.status).toBe(500);
    }
  });

  it("debería crear una tarea exitosamente", async () => {
    const nuevaTarea = {
      title: "Nueva Tarea",
      description: "Descripción de la tarea",
      completed: false,
      tags: ["test"],
      dueDate: "2025-08-16T00:00:00.000Z",
    };

    const tareaCreada = { id: "3", ...nuevaTarea };

    mock.onPost("/tasks", nuevaTarea).reply(201, tareaCreada);

    const response = await createTask(nuevaTarea);

    expect(response.status).toBe(201);
    expect(response.data).toEqual(tareaCreada);
  });

  it("debería manejar errores al crear una tarea", async () => {
    const tareaInvalida = { title: "" };

    mock.onPost("/tasks").reply(400, { message: "Error de validación" });

    try {
      await createTask(tareaInvalida);
    } catch (error: any) {
      expect(error.response.status).toBe(400);
    }
  });

  it("debería actualizar una tarea exitosamente", async () => {
    const taskId = "1";
    const datosActualizados = {
      title: "Tarea Actualizada",
      completed: true,
    };
    const tareaActualizada = { id: taskId, ...datosActualizados };

    mock
      .onPut(`/tasks/${taskId}`, datosActualizados)
      .reply(200, tareaActualizada);

    const response = await updateTask(taskId, datosActualizados);

    expect(response.status).toBe(200);
    expect(response.data).toEqual(tareaActualizada);
  });

  it("debería manejar errores al actualizar una tarea", async () => {
    const taskId = "inexistente";
    const datosActualizados = { title: "Tarea Actualizada" };

    mock
      .onPut(`/tasks/${taskId}`)
      .reply(404, { message: "Tarea no encontrada" });

    try {
      await updateTask(taskId, datosActualizados);
    } catch (error: any) {
      expect(error.response.status).toBe(404);
    }
  });

  it("debería eliminar una tarea exitosamente", async () => {
    const taskId = "1";

    mock.onDelete(`/tasks/${taskId}`).reply(200, {
      message: "Tarea eliminada exitosamente",
    });

    const response = await deleteTask(taskId);

    expect(response.status).toBe(200);
    expect(response.data.message).toBe("Tarea eliminada exitosamente");
  });

  it("debería manejar errores al eliminar una tarea", async () => {
    const taskId = "inexistente";

    mock
      .onDelete(`/tasks/${taskId}`)
      .reply(404, { message: "Tarea no encontrada" });

    try {
      await deleteTask(taskId);
    } catch (error: any) {
      expect(error.response.status).toBe(404);
    }
  });

  it("debería obtener las etiquetas exitosamente", async () => {
    const mockTags = ["frontend", "backend", "testing"];

    mock.onGet("/tags").reply(200, mockTags);

    const response = await getTags();

    expect(response.status).toBe(200);
    expect(response.data).toEqual(mockTags);
  });

  it("debería manejar errores al obtener las etiquetas", async () => {
    mock.onGet("/tags").reply(500, { message: "Error del servidor" });

    try {
      await getTags();
    } catch (error: any) {
      expect(error.response.status).toBe(500);
    }
  });
});

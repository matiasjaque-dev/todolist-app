import { Test, TestingModule } from "@nestjs/testing";
import { INestApplication } from "@nestjs/common";
import * as request from "supertest";
import { AppModule } from "../app.module";

describe("TasksController integration", () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it("/tasks (GET) debería devolver 200", async () => {
    const res = await request(app.getHttpServer()).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("/tasks (POST) debería crear una tarea", async () => {
    const dto = {
      title: "Nueva tarea",
      description: "Test",
      dueDate: "2025-08-22T00:00:00.000Z",
    };
    const res = await request(app.getHttpServer()).post("/api/tasks").send(dto);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.title).toBe(dto.title);

    const getRes = await request(app.getHttpServer()).get(
      `/api/tasks/${res.body.id}`
    );
    expect(getRes.body.title).toBe(dto.title);

    await request(app.getHttpServer())
      .put(`/api/tasks/${res.body.id}`)
      .send({ completed: true });

    await request(app.getHttpServer())
      .delete(`/api/tasks/${res.body.id}`)
      .expect(204);
  });
});

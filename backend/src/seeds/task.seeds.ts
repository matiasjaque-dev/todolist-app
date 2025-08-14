import { Task } from "src/tasks/entities/task.entity";

const taskSeeds = [
  {
    title: "Completar documentación del proyecto",
    description:
      "Escribir la documentación técnica completa del sistema de tareas",
    completed: false,
    tags: ["documentación", "proyecto", "importante"],
    dueDate: new Date("2025-08-20"),
  },
  {
    title: "Implementar autenticación JWT",
    description: "Agregar sistema de autenticación con tokens JWT",
    completed: false,
    tags: ["backend", "seguridad", "jwt"],
    dueDate: new Date("2025-08-18"),
  },
  {
    title: "Diseñar interfaz de usuario",
    description: "Crear mockups y diseños para la interfaz principal",
    completed: true,
    tags: ["frontend", "diseño", "ui/ux"],
    dueDate: new Date("2025-08-15"),
  },
  {
    title: "Configurar CI/CD Pipeline",
    description: "Establecer pipeline de integración y despliegue continuo",
    completed: false,
    tags: ["devops", "ci/cd", "automatización"],
    dueDate: new Date("2025-08-25"),
  },
  {
    title: "Optimizar consultas de base de datos",
    description: "Mejorar el rendimiento de las consultas más frecuentes",
    completed: false,
    tags: ["base-de-datos", "optimización", "performance"],
    dueDate: new Date("2025-08-22"),
  },
  {
    title: "Implementar tests unitarios",
    description: "Escribir tests para todos los servicios principales",
    completed: true,
    tags: ["testing", "calidad", "unitarios"],
    dueDate: new Date("2025-08-12"),
  },
];

export async function seedTasks(): Promise<void> {
  try {
    // Limpiar datos existentes
    await Task.destroy({ where: {} });

    // Insertar datos de prueba
    await Task.bulkCreate(taskSeeds);

    console.info("Tareas creadas exitosamente");
  } catch (error) {
    console.error("Error al crear las tareas iniciales", error);
    throw error;
  }
}

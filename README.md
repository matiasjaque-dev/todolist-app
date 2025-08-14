# Todo List App

Una aplicación completa de gestión de tareas desarrollada con NestJS, React y PostgreSQL, containerizada con Docker.

## 🚀 Tecnologías Utilizadas

### Backend

- **NestJS** - Framework de Node.js
- **Sequelize** - ORM para TypeScript
- **PostgreSQL** - Base de datos
- **Class Validator** - Validación de datos

### Frontend

- **React 18** - Biblioteca de interfaz de usuario
- **Vite** - Build tool y dev server
- **Axios** - Cliente HTTP
- **Tailwind** - Estilos modulares

### DevOps

- **Docker & Docker Compose** - Containerización
- **PostgreSQL 15 Alpine** - Base de datos en contenedor

## 📁 Estructura del Proyecto

```
todolist-app/
├── backend/                         # API NestJS
│   ├── src/
│   │   ├── common/filters/          # Filtros globales de NestJS
│   │   │   └── http-exception.filter.ts   # Controlador de errores
│   │   ├── seeds/
│   │   │   └── tasks.seeds.ts       # Mocks de tasks
│   │   ├── tasks/
│   │   │   ├── dto/                 # Validadores de entrada para create/update task
│   │   │   ├── entities/            # Modelo y entidades Sequelize
│   │   │   ├── tasks.controller.ts  # Controlador de tasks
│   │   │   ├── tasks.integration.spec.ts # Tests de integración de tasks
│   │   │   ├── tasks.module.ts      # Configuración del módulo de tasks
│   │   │   ├── tasks.service.ts     # Lógica de negocio de tasks
│   │   │   └── tasks.service.spec.ts # Tests unitarios de service
│   │   ├── app.module.ts            # Módulo raíz
│   │   └── main.ts                  # Punto de entrada de la app
│   ├── Dockerfile                    # Configuración de Docker
│   ├── jest.config.js                # Configuración de Jest
│   ├── nest-cli.json                 # Configuración CLI NestJS
│   ├── package-lock.json
│   └── package.json                  # Dependencias y scripts
│   └── tsconfig.json                 # Configuración TypeScript
├── frontend/                     # Aplicación frontend con React, Vite y TypeScript
│   ├── coverage/                 # Reportes de cobertura de tests
│   ├── node_modules/             # Dependencias del proyecto
│   ├── src/
│   │   ├── components/           # Componentes reutilizables
│   │   │   ├── test/         # Archivos de tests para los componentes
│   │   │   ├── Filters.tsx       # Componente para filtrar tareas
│   │   │   ├── TaskModal.tsx     # Componente modal (pop-up)
│   │   │   └── TaskTable.tsx     # Componente para mostrar la tabla de tareas
│   │   ├── interfaces/           # Definiciones de tipos para TypeScript
│   │   ├── Pages/                # Componentes que actúan como páginas de la aplicación
│   │   │   └── Tasks.tsx         # Página principal de la lista de tareas
│   │   ├── services/             # Lógica para interactuar con el backend
│   │   │   ├── test/         # Archivos de tests para los servicios
│   │   │   └── task.services.ts  # Servicio para la API de tareas
│   │   ├── store/                # Configuración de Redux Toolkit
│   │   │   ├── store.ts          # Configuración del store global
│   │   │   └── taskSlice.ts      # Slice de Redux para manejar el estado de las tareas
│   │   ├── App.tsx               # Componente principal de la aplicación
│   │   ├── index.css             # Estilos globales
│   │   ├── main.tsx              # Punto de entrada de la aplicación
│   │   └── setupTests.ts         # Archivo de configuración de tests
│   ├── Dockerfile                # Instrucciones para construir la imagen de Docker del frontend
│   ├── index.html                # Plantilla HTML principal (entry point)
│   ├── jest.config.js            # Configuración de Jest para testing
│   ├── package.json              # Metadatos y scripts del proyecto
│   ├── package-lock.json         # Versiones exactas de las dependencias
│   ├── postcss.config.js         # Configuración de PostCSS
│   ├── tailwind.config.js        # Configuración de Tailwind CSS
│   ├── tsconfig.json             # Configuración principal de TypeScript
│   ├── tsconfig.node.json        # Configuración de TypeScript para el entorno de Node.js (Vite)
│   └── vite.config.ts            # Archivo de configuración de Vite
├── docker-compose.yml      # Configuración de servicios
├── .env                   # Variables de entorno
└── README.md             # Este archivo
```

## ⚙️ Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
# Database
DB_HOST=postgres
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_DATABASE=todolist


# Application
BACKEND_PORT=3001
FRONTEND_PORT=3000

# API
VITE_API_URL=http://localhost:3001

```

## 🛠️ Instalación y Ejecución

### Prerrequisitos

- Docker
- Docker Compose
- Git

### Docker Compose

1. **Clonar el repositorio:**

   ```bash
   git clone <url-del-repositorio>
   cd todolist-app
   ```

2. **Configurar variables de entorno:**

   ```bash
   cp .env.example .env
   # Editar .env con tus valores
   ```

3. **Levantar todos los servicios:**

   ```bash
   docker compose up --build
   ```

4. **Acceder a la aplicación:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Base de datos: localhost:5432

## 👤 Desarrollado por

**[Matias Jaque]** - Prueba Técnica Evol Energy

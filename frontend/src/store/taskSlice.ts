import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import {
  getTasks,
  createTask as createTaskAPI,
  updateTask as updateTaskAPI,
  deleteTask as deleteTaskAPI,
} from "../services/task.services";
import { Task } from "../interfaces/task";

export interface FilterState {
  search: string;
  completed: string;
  tag: string;
  sortBy: string;
  sortOrder: string;
  dateRange: string;
}

interface TaskState {
  items: Task[];
  filteredItems: Task[];
  filters: FilterState;
  loading: boolean;
  error: string | null;
}

const initialFilters: FilterState = {
  search: "",
  completed: "all",
  tag: "",
  sortBy: "createdAt",
  sortOrder: "desc",
  dateRange: "all",
};

const initialState: TaskState = {
  items: [],
  filteredItems: [],
  filters: initialFilters,
  loading: false,
  error: null,
};

const applyFiltersToTasks = (tasks: Task[], filters: FilterState): Task[] => {
  let filtered = [...tasks];

  // Filtro por búsqueda
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (task) =>
        task.title.toLowerCase().includes(searchLower) ||
        task.description.toLowerCase().includes(searchLower) ||
        task.tags.some((tag) => tag.toLowerCase().includes(searchLower))
    );
  }

  // Filtro por estado completado
  if (filters.completed !== "all") {
    const isCompleted = filters.completed === "true";
    filtered = filtered.filter((task) => task.completed === isCompleted);
  }

  // Filtro por etiqueta
  if (filters.tag) {
    filtered = filtered.filter((task) => task.tags.includes(filters.tag));
  }

  // Filtro por rango de fechas
  if (filters.dateRange !== "all") {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    filtered = filtered.filter((task) => {
      const dueDate = new Date(task.dueDate);

      switch (filters.dateRange) {
        case "today":
          const taskDate = new Date(
            dueDate.getFullYear(),
            dueDate.getMonth(),
            dueDate.getDate()
          );
          return taskDate.getTime() === today.getTime();

        case "week":
          const weekFromNow = new Date(today);
          weekFromNow.setDate(today.getDate() + 7);
          return dueDate >= today && dueDate <= weekFromNow;

        case "month":
          const monthFromNow = new Date(today);
          monthFromNow.setMonth(today.getMonth() + 1);
          return dueDate >= today && dueDate <= monthFromNow;

        case "overdue":
          return dueDate < today && !task.completed;

        default:
          return true;
      }
    });
  }

  // Aplicar ordenamiento
  filtered.sort((a, b) => {
    let aValue: any;
    let bValue: any;

    switch (filters.sortBy) {
      case "title":
        aValue = a.title.toLowerCase();
        bValue = b.title.toLowerCase();
        break;
      case "dueDate":
        aValue = new Date(a.dueDate);
        bValue = new Date(b.dueDate);
        break;
      case "createdAt":
      default:
        aValue = new Date(a.createdAt);
        bValue = new Date(b.createdAt);
        break;
    }

    if (aValue < bValue) {
      return filters.sortOrder === "asc" ? -1 : 1;
    }
    if (aValue > bValue) {
      return filters.sortOrder === "asc" ? 1 : -1;
    }
    return 0;
  });

  return filtered;
};

// Async Thunks
export const fetchTasks = createAsyncThunk(
  "tasks/fetchTasks",
  async (queryParams?: string, { rejectWithValue }) => {
    try {
      const url = queryParams ? `/tasks?${queryParams}` : "/tasks";
      const response = await getTasks();
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al cargar las tareas"
      );
    }
  }
);

export const createTask = createAsyncThunk(
  "tasks/createTask",
  async (
    taskData: Omit<Task, "id" | "createdAt" | "updatedAt">,
    { rejectWithValue }
  ) => {
    try {
      const response = await createTaskAPI(taskData);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al crear la tarea"
      );
    }
  }
);

export const updateTask = createAsyncThunk(
  "tasks/updateTask",
  async (
    { id, task }: { id: string; task: Partial<Task> },
    { rejectWithValue }
  ) => {
    try {
      const response = await updateTaskAPI(id, task);
      return response.data;
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al actualizar la tarea"
      );
    }
  }
);

export const deleteTask = createAsyncThunk(
  "tasks/deleteTask",
  async (id: string, { rejectWithValue }) => {
    try {
      await deleteTaskAPI(id);
      return parseInt(id);
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || "Error al eliminar la tarea"
      );
    }
  }
);

const persistedFilters = localStorage.getItem("taskFilters")
  ? JSON.parse(localStorage.getItem("taskFilters")!)
  : initialState.filters;

// Slice
const taskSlice = createSlice({
  name: "tasks",
  initialState: {
    ...initialState,
    filters: persistedFilters,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setTasks: (state, action: PayloadAction<Task[]>) => {
      state.items = action.payload;
    },
    // Acción para actualizar una tarea localmente (optimistic updates)
    updateTaskLocal: (
      state,
      action: PayloadAction<{ id: number; updates: Partial<Task> }>
    ) => {
      const { id, updates } = action.payload;
      const taskIndex = state.items.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        state.items[taskIndex] = { ...state.items[taskIndex], ...updates };
      }
    },
    // Reducer para actualizar filtros
    updateFilters: (state, action: PayloadAction<Partial<FilterState>>) => {
      state.filters = { ...state.filters, ...action.payload };
      // Aplicar filtros inmediatamente cuando cambien
      state.filteredItems = applyFiltersToTasks(state.items, state.filters);
    },

    // Reducer para limpiar filtros
    clearFilters: (state) => {
      state.filters = initialFilters;
      state.filteredItems = applyFiltersToTasks(state.items, state.filters);
    },

    // Reducer para aplicar filtros manualmente si es necesario
    applyFilters: (state) => {
      state.filteredItems = applyFiltersToTasks(state.items, state.filters);
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Tasks
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filteredItems = applyFiltersToTasks(state.items, state.filters);
        state.error = null;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Create Task
      .addCase(createTask.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.loading = false;
        state.items.unshift(action.payload);
        state.filteredItems = applyFiltersToTasks(state.items, state.filters);
        state.error = null;
      })
      .addCase(createTask.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // Update Task
      .addCase(updateTask.pending, (state) => {
        state.error = null;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const updatedTask = action.payload;
        const index = state.items.findIndex(
          (task) => task.id === updatedTask.id
        );
        if (index !== -1) {
          state.items[index] = updatedTask;
          state.filteredItems = applyFiltersToTasks(state.items, state.filters);
        }
        state.error = null;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.error = action.payload as string;
      })

      // Delete Task
      .addCase(deleteTask.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((task) => task.id !== action.payload);
        state.filteredItems = applyFiltersToTasks(state.items, state.filters);
        state.error = null;
      })
      .addCase(deleteTask.rejected, (state, action) => {
        state.error = action.payload as string;
      });
  },
});

export const { updateFilters, clearFilters, applyFilters } = taskSlice.actions;
export default taskSlice.reducer;

/* export const { clearError, setTasks, updateTaskLocal } = taskSlice.actions;
export default taskSlice.reducer; */

// Selectors
export const selectTasks = (state: { tasks: TaskState }) => state.tasks.items;
export const selectTasksLoading = (state: { tasks: TaskState }) =>
  state.tasks.loading;
export const selectTasksError = (state: { tasks: TaskState }) =>
  state.tasks.error;

// Selector para tareas filtradas (puedes usar esto en los componentes si necesitas filtrado local adicional)
export const selectTasksByStatus = (
  state: { tasks: TaskState },
  completed?: boolean
) => {
  if (completed === undefined) return state.tasks.items;
  return state.tasks.items.filter((task) => task.completed === completed);
};

export const selectTasksByTag = (state: { tasks: TaskState }, tag: string) => {
  if (!tag) return state.tasks.items;
  return state.tasks.items.filter((task) => task.tags.includes(tag));
};

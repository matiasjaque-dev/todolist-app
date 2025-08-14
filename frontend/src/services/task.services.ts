import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const api = axios.create({
  baseURL: `${API_URL}/api`,
});

// TASKS
export const getTasks = () => api.get("/tasks");
export const createTask = (task: any) => api.post("/tasks", task);
export const updateTask = (id: string, task: any) =>
  api.put(`/tasks/${id}`, task);
export const deleteTask = (id: string) => api.delete(`/tasks/${id}`);

// TAGS
export const getTags = () => api.get("/tags");

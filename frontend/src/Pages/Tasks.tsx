// src/Pages/Tasks.tsx
import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../store/store";
import { fetchTasks } from "../store/taskSlice";
import TaskTable from "../components/TaskTable";
import Filters from "../components/Filters";

export default function Tasks() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Cargar todas las tareas al inicializar la página
    // Los filtros se aplicarán automáticamente en el cliente
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div className="space-y-4">
      <Filters />
      <TaskTable />
    </div>
  );
}

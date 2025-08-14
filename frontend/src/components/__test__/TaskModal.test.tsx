/* import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import TaskModal from "../TaskModal";
import * as taskSlice from "../../store/taskSlice";
import { getTags } from "../../services/task.services";
import "@testing-library/jest-dom";

// =======================
// Mocks
// =======================
jest.mock("../../services/task.services", () => ({
  getTags: jest.fn(),
}));
jest.mock("react-hot-toast", () => ({ success: jest.fn() }));

// Mock createTask y updateTask con unwrap
jest.spyOn(taskSlice, "createTask").mockImplementation((data) => {
  return () => ({
    unwrap: () => Promise.resolve({ payload: data }),
  });
});
jest.spyOn(taskSlice, "updateTask").mockImplementation((data) => {
  return () => ({
    unwrap: () => Promise.resolve({ payload: data }),
  });
});

describe("TaskModal Integration Test", () => {
  let store: any;
  let onCloseMock: jest.Mock;

  beforeEach(() => {
    const dummyReducer = (state = {}, action: any) => state;

    store = configureStore({
      reducer: { task: dummyReducer },
    });

    // Necesario para simular dispatch en el test
    store.dispatch = jest.fn(() => Promise.resolve());

    onCloseMock = jest.fn();

    (getTags as jest.Mock).mockResolvedValue({
      data: ["Urgente", "Importante"],
    });
  });

  it("crea una nueva tarea con etiquetas y cierra el modal", async () => {
    render(
      <Provider store={store}>
        <TaskModal isOpen={true} onClose={onCloseMock} isCreating={true} />
      </Provider>
    );

    // Esperar a que se carguen las etiquetas
    await waitFor(() => expect(getTags).toHaveBeenCalled());

    // Llenar título
    fireEvent.change(screen.getByPlaceholderText(/Ingresa el título/i), {
      target: { value: "Tarea de prueba" },
    });

    // Llenar descripción
    fireEvent.change(screen.getByPlaceholderText(/Describe los detalles/i), {
      target: { value: "Descripción de la tarea" },
    });

    // Llenar fecha límite
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    fireEvent.change(screen.getByLabelText(/Fecha Límite/i), {
      target: { value: tomorrow.toISOString().split("T")[0] },
    });

    // Agregar nueva etiqueta
    fireEvent.change(screen.getByPlaceholderText(/Nueva etiqueta/i), {
      target: { value: "Backend" },
    });
    fireEvent.click(screen.getByRole("button", { name: /Agregar etiqueta/i }));

    // Agregar etiqueta existente
    fireEvent.click(screen.getByText("Urgente"));

    // Click en "Crear Tarea"
    fireEvent.click(screen.getByRole("button", { name: /Crear Tarea/i }));

    // Esperar que se llame dispatch y cierre del modal
    await waitFor(() => {
      expect(store.dispatch).toHaveBeenCalled();
      expect(onCloseMock).toHaveBeenCalled();
    });
  });
});
 */

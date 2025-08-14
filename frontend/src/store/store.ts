import { configureStore } from "@reduxjs/toolkit";
import taskReducer from "./taskSlice";

const persistMiddleware = (store) => (next) => (action) => {
  const result = next(action);
  if (action.type.startsWith("tasks/")) {
    localStorage.setItem(
      "taskFilters",
      JSON.stringify(store.getState().tasks.filters)
    );
  }
  return result;
};

export const store = configureStore({
  reducer: {
    tasks: taskReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(persistMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

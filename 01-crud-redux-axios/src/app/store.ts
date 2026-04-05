import { configureStore } from "@reduxjs/toolkit";
import employeesReducers from "../features/employees/employeeSlice";

export const store = configureStore({
  reducer: {
    employee: employeesReducers,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

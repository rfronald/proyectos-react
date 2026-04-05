import { createSlice } from "@reduxjs/toolkit";
import type { EmployeeState } from "./types";
import {
  createEmployeeThunk,
  deleteEmployeeThunk,
  getEmployeesThunk,
  updateEmployeeThunk,
} from "./employeesThunks";

const initialState: EmployeeState = {
  employees: [],
  filteredEmployees: [],
  searchTerm: "",
  loading: false,
  error: null,
};

export const employeesSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getEmployeesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEmployeesThunk.fulfilled, (state, action) => {
        state.employees = action.payload;
        state.filteredEmployees = action.payload;
        state.loading = false;
      })
      .addCase(getEmployeesThunk.rejected, (state, action) => {
        state.error = action.payload ? action.payload : "Error unknown";
        state.loading = false;
      })

      .addCase(createEmployeeThunk.fulfilled, (state, action) => {
        state.employees.push(action.payload);
        state.filteredEmployees.push(action.payload);
      })
      .addCase(updateEmployeeThunk.fulfilled, (state, action) => {
        state.employees = state.employees.map((employee) => {
          if (employee.id === action.payload.id) {
            return action.payload;
          }
          return employee;
        });
        state.filteredEmployees = state.employees;
      })
      .addCase(deleteEmployeeThunk.fulfilled, (state, action) => {
        state.employees = state.employees.filter(
          (employee) => employee.id !== action.payload,
        );
        state.filteredEmployees = state.employees;
      });
  },
});

export default employeesSlice.reducer;

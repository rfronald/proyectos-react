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
  searchTerm: "",
  loading: false,
  error: null,
};

export const employeesSlice = createSlice({
  name: "employees",
  initialState,
  reducers: {
    searchEmployees: (state, action) => {
      // console.log("slice:", action.payload);
      state.searchTerm = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getEmployeesThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEmployeesThunk.fulfilled, (state, action) => {
        state.employees = action.payload;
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
      })
      .addCase(deleteEmployeeThunk.fulfilled, (state, action) => {
        state.employees = state.employees.filter(
          (employee) => employee.id !== action.payload,
        );
      });
  },
});

export const { searchEmployees } = employeesSlice.actions;
export default employeesSlice.reducer;

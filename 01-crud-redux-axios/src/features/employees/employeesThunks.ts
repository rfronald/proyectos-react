import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  updateEmployeeApi,
  createEmployeeApi,
  deleteEmployeeApi,
  getEmployeesApi,
} from "../../services/employeeApi";

import type { Employee, EmployeeWithId, EmployeeId } from "./types";

export const getEmployeesThunk = createAsyncThunk<
  EmployeeWithId[],
  void,
  { rejectValue: string }
>("employees/getEmployees", async (_, thunkAPI) => {
  try {
    const result = await getEmployeesApi();
    return result;
  } catch (err: unknown) {
    return thunkAPI.rejectWithValue(
      err instanceof Error ? err.message : "Error unknown",
    );
  }
});

export const createEmployeeThunk = createAsyncThunk<
  EmployeeWithId,
  Employee,
  { rejectValue: string }
>("employees/createEmployee", async (newEmployee, thunkAPI) => {
  try {
    const result = await createEmployeeApi(newEmployee);
    return result;
  } catch (err: unknown) {
    return thunkAPI.rejectWithValue(
      err instanceof Error ? err.message : "Error unknown",
    );
  }
});

export const updateEmployeeThunk = createAsyncThunk<
  EmployeeWithId,
  { id: EmployeeId; data: Employee },
  { rejectValue: string }
>("employees/updateEmployee", async ({ id, data }, thunkAPI) => {
  try {
    const result = await updateEmployeeApi(id, data);
    return result;
  } catch (err: unknown) {
    return thunkAPI.rejectWithValue(
      err instanceof Error ? err.message : "Error unknown",
    );
  }
});

export const deleteEmployeeThunk = createAsyncThunk<
  EmployeeId,
  EmployeeId,
  { rejectValue: string }
>("employees/deleteEmployee", async (id, thunkAPI) => {
  try {
    await deleteEmployeeApi(id);
    return id;
  } catch (err: unknown) {
    return thunkAPI.rejectWithValue(
      err instanceof Error ? err.message : "Error unknown",
    );
  }
});

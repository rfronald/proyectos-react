import axios from "axios";
import type {
  Employee,
  EmployeeId,
  EmployeeWithId,
} from "../features/employees/types";

const api = axios.create({
  baseURL: "http://localhost:3004",
});

const handleAxiosError = (err: unknown, defaultMessage: string) => {
  if (axios.isAxiosError(err)) {
    return err.response?.data?.message || err.message;
  }
  return defaultMessage;
};

export const getEmployeesApi = async (): Promise<EmployeeWithId[]> => {
  try {
    const response = await api.get("/employees");
    return response.data;
  } catch (err: unknown) {
    throw new Error(handleAxiosError(err, "Error getting employees"));
  }
};

export const createEmployeeApi = async (
  newEmployee: Employee,
): Promise<EmployeeWithId> => {
  try {
    const response = await api.post("/employees", newEmployee);
    return response.data;
  } catch (err: unknown) {
    throw new Error(handleAxiosError(err, "Error adding employee"));
  }
};

export const updateEmployeeApi = async (
  id: EmployeeId,
  data: Employee,
): Promise<EmployeeWithId> => {
  try {
    const response = await api.put(`/employees/${id}`, data);
    return response.data;
  } catch (err: unknown) {
    throw new Error(handleAxiosError(err, "Error updating employee"));
  }
};

export const deleteEmployeeApi = async (
  id: EmployeeId,
): Promise<{ id: EmployeeId }> => {
  try {
    await api.delete(`/employees/${id}`);
    return { id };
  } catch (err: unknown) {
    throw new Error(handleAxiosError(err, "Error delete employee"));
  }
};

import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";

//Selectors for Get Employees
export const selectEmployeesBase = (state: RootState) =>
  state.employee.employees;
export const selectLoading = (state: RootState) => state.employee.loading;
export const selectError = (state: RootState) => state.employee.error;
export const selectSearchTerm = (state: RootState) => state.employee.searchTerm;

export const selectFilteredEmployees = createSelector(
  [selectEmployeesBase, selectSearchTerm],
  (employees, searchTerm) => {
    const normalizedSearch = searchTerm.trim().toLowerCase();
    if (normalizedSearch) {
      return employees.filter(
        (employee) =>
          employee.name.toLowerCase().includes(normalizedSearch) ||
          employee.email.toLowerCase().includes(normalizedSearch) ||
          employee.position.toLowerCase().includes(normalizedSearch),
      );
    }
    return employees;
  },
);

export const selectPaginatedEmployees = createSelector(
  [
    selectFilteredEmployees,
    (_, page) => page,
    (_, __, rowsPerPage) => rowsPerPage,
  ],
  (filtered, page, rowsPerPage) => {
    const start = page * rowsPerPage;
    const end = start + rowsPerPage;
    return filtered.slice(start, end);
  },
);

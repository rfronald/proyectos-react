import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";

//Types
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();

//Selectors for Get Employees
export const selectEmployees = (state: RootState) => state.employee.employees;
export const selectLoading = (state: RootState) => state.employee.loading;
export const selectError = (state: RootState) => state.employee.error;

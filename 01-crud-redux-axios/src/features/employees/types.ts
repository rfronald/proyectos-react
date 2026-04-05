export interface Employee {
  name: string;
  email: string;
  position: string;
}

export interface EmployeeWithId extends Employee {
  id: string;
}

export type EmployeeId = string;

export interface EmployeeState {
  employees: EmployeeWithId[];
  filteredEmployees: EmployeeWithId[];
  searchTerm: string;
  loading: boolean;
  error: string | null;
}

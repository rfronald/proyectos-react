import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import React, { useEffect, useState } from "react";
import type { Employee, EmployeeId } from "../../features/employees/types";
import { selectEmployeesBase } from "../../features/employees/employeesSelectors";
import { useAppDispatch, useAppSelector } from "../../hooks/typesRedux";
import {
  createEmployeeThunk,
  updateEmployeeThunk,
} from "../../features/employees/employeesThunks";

type Props = {
  toggleForm: boolean;
  closeForm: () => void;
  selectedEmployeeId: EmployeeId | null;
};

const emptyEmployee: Employee = {
  name: "",
  email: "",
  position: "",
};

export const EmployeeFormDialog = ({
  toggleForm,
  closeForm,
  selectedEmployeeId,
}: Props) => {
  const dispatch = useAppDispatch();
  const employees = useAppSelector(selectEmployeesBase);

  const selectedEmployee = employees.find(
    (employee) => employee.id === selectedEmployeeId,
  );
  const [newEmployee, setNewEmployee] = useState<Employee>(() => {
    if (selectedEmployee) {
      return {
        name: selectedEmployee.name,
        email: selectedEmployee.email,
        position: selectedEmployee.position,
      };
    }
    return emptyEmployee;
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewEmployee((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    if (selectedEmployeeId) {
      dispatch(
        updateEmployeeThunk({
          id: selectedEmployeeId,
          data: newEmployee,
        }),
      );
    } else {
      dispatch(createEmployeeThunk(newEmployee));
    }
    setNewEmployee(emptyEmployee);
    closeForm();
  };

  return (
    <Dialog
      open={toggleForm}
      onClose={closeForm}
      fullWidth={true}
      maxWidth="xs"
    >
      <DialogTitle>
        {selectedEmployeeId ? "Update Record" : "New Record"}
      </DialogTitle>
      <IconButton
        aria-label="close"
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
        onClick={(e) => {
          e.currentTarget.blur();
          closeForm();
        }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent>
        <form id="newRecord" onSubmit={handleSubmit}>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="name"
            label="Name"
            type="text"
            fullWidth
            variant="outlined"
            autoComplete="off"
            value={newEmployee.name}
            onChange={handleChange}
          />
          <TextField
            required
            margin="dense"
            id="email"
            name="email"
            label="Email Address"
            type="email"
            fullWidth
            variant="outlined"
            value={newEmployee.email}
            onChange={handleChange}
          />
          <TextField
            required
            margin="dense"
            id="position"
            name="position"
            label="Position"
            type="text"
            fullWidth
            variant="outlined"
            autoComplete="off"
            value={newEmployee.position}
            onChange={handleChange}
          />
        </form>
      </DialogContent>
      <DialogActions>
        <Button variant="text" onClick={closeForm}>
          Cancel
        </Button>
        <Button variant="text" type="submit" form="newRecord">
          {selectedEmployeeId ? "Update Register" : "Register"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

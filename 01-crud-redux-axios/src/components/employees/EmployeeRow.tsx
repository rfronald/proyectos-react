import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Button from "@mui/material/Button";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Stack } from "@mui/material";
import { useAppDispatch } from "../../features/employees/employeesSelectors";
import { deleteEmployeeThunk } from "../../features/employees/employeesThunks";
import type {
  EmployeeId,
  EmployeeWithId,
} from "../../features/employees/types";

type Props = {
  index: number;
  employee: EmployeeWithId;
  openForm: () => void;
  setSelectedEmployeeId: (id: EmployeeId | null) => void;
};

export const EmployeeRow = ({
  index,
  employee,
  openForm,
  setSelectedEmployeeId,
}: Props) => {
  const dispatch = useAppDispatch();
  const { id, name, email, position } = employee;
  
  const handleUpdate = () => {
    setSelectedEmployeeId(id);
    openForm();
  };

  const handleDelete = () => {
    dispatch(deleteEmployeeThunk(id));
  };

  return (
    <>
      <TableRow sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
        <TableCell component="th" scope="row">
          {index + 1}
        </TableCell>
        <TableCell align="left" sx={{ fontWeight: "bold" }}>
          {name}
        </TableCell>
        <TableCell align="left">{email}</TableCell>
        <TableCell align="left">{position}</TableCell>
        <TableCell align="center">
          <Stack
            spacing={1}
            direction="row"
            sx={{ justifyContent: "center", alignItems: "center" }}
          >
            <Button
              variant="outlined"
              color="primary"
              startIcon={<EditIcon />}
              onClick={(e) => {
                handleUpdate();
                e.currentTarget.blur();
              }}
            >
              Edit
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={() => handleDelete()}
            >
              Delete
            </Button>
          </Stack>
        </TableCell>
      </TableRow>
    </>
  );
};
